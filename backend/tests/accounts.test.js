import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ADMIN, browser, codeFor, newAdmin, newMember, tokenFor, waitForMail } from './helpers.js';

test('sign up, log out and log in', async () => {
  const asha = browser();
  const details = {
    name: 'Asha Verma',
    email: ' Asha@Example.com ',
    password: 'long-enough',
    problems: ['air'],
  };
  const start = await asha.post('/auth/signup', details);
  assert.equal(start.status, 202);
  const code = await codeFor('asha@example.com');
  assert.equal(JSON.stringify(start.body).includes(code), false, 'the code is only in the email');
  assert.equal((await asha.get('/auth/me')).body.user, null, 'no account before the code');
  const early = { email: 'asha@example.com', password: 'long-enough' };
  assert.equal((await browser().post('/auth/login', early)).status, 401);

  const { key } = start.body;
  const signup = await asha.post('/auth/signup/confirm', { key, code: ` ${code} ` });
  assert.equal(signup.status, 201);
  assert.equal(signup.body.user.emailVerified, true);
  await waitForMail((mail) => mail.to.includes('asha@example.com') && /Welcome to/.test(mail.text));
  assert.equal((await asha.post('/auth/signup/confirm', { key, code })).status, 410, 'only once');
  assert.equal(signup.body.user.email, 'asha@example.com');
  assert.deepEqual(signup.body.user.groups, ['air']);
  assert.equal(JSON.stringify(signup.body).includes('passwordHash'), false);

  assert.equal((await asha.post('/auth/signup', details)).status, 409);
  await asha.post('/auth/logout');
  assert.equal((await asha.get('/auth/me')).body.user, null);
  assert.equal(
    (await asha.post('/auth/login', { email: 'asha@example.com', password: 'wrong' })).status,
    401,
  );
  assert.equal(
    (await asha.post('/auth/login', { email: 'nobody@example.com', password: 'wrong' })).status,
    401,
  );
  assert.equal(
    (await asha.post('/auth/login', { email: 'ASHA@example.com', password: 'long-enough' })).status,
    200,
  );
  assert.equal((await asha.get('/auth/me')).body.user.name, 'Asha Verma');
});

test('sign-up codes: wrong ones, old ones and new ones', async () => {
  const { PendingSignup } = await import('../src/models/PendingSignup.js');
  const person = { name: 'Ravi Kumar', email: 'ravi@example.com', password: 'long-enough' };
  const { key } = (await browser().post('/auth/signup', person)).body;
  const code = await codeFor(person.email);
  const wrong = code === '000000' ? '111111' : '000000';
  const type = (value) => browser().post('/auth/signup/confirm', { key, code: value });

  const tries = await Promise.all(Array.from({ length: 5 }, () => type(wrong)));
  assert.ok(tries.every((answer) => answer.status === 400 && answer.body.fields.code));
  assert.equal((await type(code)).status, 410, 'after five wrong tries even the right one is dead');

  const again = () => browser().post('/auth/signup/code', { key });
  assert.equal((await again()).status, 429, 'not within a minute');
  const minuteAgo = { mailedAt: new Date(Date.now() - 61_000) };
  await PendingSignup.updateOne({ key }, minuteAgo);
  assert.equal((await again()).status, 200);
  await PendingSignup.updateOne({ key }, { codeEndsAt: new Date(0) });
  let newest;
  for (let i = 0; i < 100 && (!newest || newest === code); i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 20));
    newest = await codeFor(person.email);
  }
  assert.equal((await type(newest)).status, 410, 'too old');

  // Somebody else signing up with the same address cannot slip their own password in.
  const thief = (await browser().post('/auth/signup', { ...person, password: 'thief-pass' })).body;
  assert.notEqual(thief.key, key);
  await PendingSignup.updateOne({ key }, { codeEndsAt: new Date(Date.now() + 60_000) });
  assert.equal((await type(newest)).status, 201);
  const login = (password) => browser().post('/auth/login', { email: person.email, password });
  assert.equal((await login('long-enough')).status, 200);
  assert.equal((await login('thief-pass')).status, 401);
  const late = await browser().post('/auth/signup/confirm', { key: thief.key, code: '123456' });
  assert.equal(late.status, 410, 'other sign-ups for this address are gone');

  const many = { ...person, email: 'many@example.com' };
  for (let i = 0; i < 5; i += 1) await browser().post('/auth/signup', many);
  assert.equal((await browser().post('/auth/signup', many)).status, 429, 'no full inbox');
});

test('bad details are refused with a message for the field', async () => {
  const answer = await browser().post('/auth/signup', {
    name: 'A',
    email: 'no',
    password: '123',
    problems: ['moon'],
  });
  assert.equal(answer.status, 400);
  assert.ok(answer.body.fields.name && answer.body.fields.email && answer.body.fields.password);
  assert.equal(
    (await browser().post('/auth/login', { email: { $ne: '' }, password: { $ne: '' } })).status,
    400,
  );
});

test('nobody can give themselves a role or points', async () => {
  const member = browser();
  const start = await member.post('/auth/signup', {
    name: 'Sly Fox',
    email: 'sly@example.com',
    password: 'long-enough',
    role: 'admin',
    points: 999,
    emailVerified: true,
  });
  const code = await codeFor('sly@example.com');
  const answer = await member.post('/auth/signup/confirm', { key: start.body.key, code });
  assert.equal(answer.body.user.role, 'member');
  assert.equal(answer.body.user.points, 0);
  assert.equal((await member.patch('/me', { role: 'admin' })).status, 400);
  assert.equal((await member.get('/admin/overview')).status, 401);
});

test('the account locks after many wrong passwords', async () => {
  const member = await newMember();
  for (let i = 0; i < 8; i += 1) {
    await browser().post('/auth/login', { email: member.email, password: 'wrong' });
  }
  const right = await browser().post('/auth/login', {
    email: member.email,
    password: 'good-password',
  });
  assert.equal(right.status, 429);
});

test('new password by email: works once and logs out other devices', async () => {
  const member = await newMember();
  const helper = browser();
  assert.equal((await helper.post('/auth/forgot', { email: 'nobody@example.com' })).status, 200);
  assert.equal((await helper.post('/auth/forgot', { email: member.email })).status, 200);
  const token = await tokenFor(member.email, 'Set a new password');
  assert.equal(
    (await helper.post('/auth/reset', { token, password: 'brand-new-password' })).status,
    200,
  );
  assert.equal(
    (await helper.post('/auth/reset', { token, password: 'again-new-password' })).status,
    400,
  );
  assert.equal((await member.get('/auth/me')).body.user, null);
  assert.equal(
    (await browser().post('/auth/login', { email: member.email, password: 'brand-new-password' }))
      .status,
    200,
  );
});

test('profile, password change and deleting the account', async () => {
  const member = await newMember();
  const profile = await member.patch('/me', { area: 'Sector 45', showOnLeaderboard: false });
  assert.equal(profile.body.user.area, 'Sector 45');
  assert.equal(
    (await member.post('/me/password', { current: 'wrong', password: 'another-password' })).status,
    400,
  );
  assert.equal(
    (await member.post('/me/password', { current: 'good-password', password: 'another-password' }))
      .status,
    200,
  );
  assert.equal((await member.get('/me/overview')).status, 200);
  assert.equal((await member.delete('/me', { password: 'wrong' })).status, 400);
  assert.equal((await member.delete('/me', { password: 'another-password' })).status, 200);
  assert.equal(
    (await browser().post('/auth/login', { email: member.email, password: 'another-password' }))
      .status,
    401,
  );
});

test('admin login uses the ID and password from .env', async () => {
  const admin = browser();
  assert.equal((await admin.post('/admin/login', { ...ADMIN, password: 'nope' })).status, 401);
  assert.equal((await admin.post('/admin/login', { ...ADMIN, id: 'nope' })).status, 401);
  assert.equal((await admin.get('/admin/me')).body.staff, null);
  for (const [query, isPanel] of [
    ['?panel=door-9x', true],
    ['?panel=door', false],
    ['?panel=', false],
    ['?panel[]=door-9x', false],
    ['', false],
  ]) {
    assert.equal((await admin.get(`/admin/me${query}`)).body.isPanel, isPanel, query);
  }
  assert.equal((await admin.post('/admin/login', ADMIN)).status, 200);
  assert.equal((await admin.get('/admin/me')).body.staff.role, 'admin');
  await admin.post('/admin/logout');
  assert.equal((await admin.get('/admin/overview')).status, 401);
});

test('a changed cookie or a request from another website is refused', async () => {
  const admin = await newAdmin();
  const cookie = admin.cookies.get('gbtg_admin');
  admin.cookies.set('gbtg_admin', `${cookie.slice(0, -4)}AAAA`);
  assert.equal((await admin.get('/admin/overview')).status, 401);
  assert.equal((await browser('https://evil.example').post('/admin/login', ADMIN)).status, 403);
});

test('editors can check and edit, but not see contact lists', async () => {
  const admin = await newAdmin();
  const editor = await newMember();
  assert.equal((await admin.patch(`/admin/members/${editor.id}`, { role: 'editor' })).status, 200);
  assert.equal((await editor.get('/admin/proofs')).status, 200);
  assert.equal((await editor.get('/admin/content/events')).status, 200);
  const closed = [
    'requests',
    'requests.csv',
    'members',
    'subscribers',
    'subscribers.csv',
    'rsvps',
    'settings',
    'history',
  ];
  for (const page of closed) assert.equal((await editor.get(`/admin/${page}`)).status, 403, page);
  assert.equal((await editor.patch(`/admin/members/${editor.id}`, { role: 'admin' })).status, 403);
});

test('a blocked member is out at once and cannot come back', async () => {
  const admin = await newAdmin();
  const member = await newMember();
  await admin.patch(`/admin/members/${member.id}`, { blocked: true });
  assert.equal((await member.get('/me/overview')).status, 401);
  assert.equal(
    (await browser().post('/auth/login', { email: member.email, password: 'good-password' }))
      .status,
    403,
  );
});
