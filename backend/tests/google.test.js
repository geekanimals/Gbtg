import assert from 'node:assert/strict';
import { test } from 'node:test';
import { browser, googlePerson, newAdmin, newMember } from './helpers.js';

const hour = () => Math.floor(Date.now() / 1000) + 3600;

// Goes to Google and comes back as this person. changes: what a wrong answer looks like.
async function comeBack(who, person, { next = '', state, ...changes } = {}) {
  const start = await who.get(`/auth/google?next=${encodeURIComponent(next)}`);
  const address = new URL(start.headers.get('location'));
  Object.keys(googlePerson).forEach((key) => delete googlePerson[key]);
  Object.assign(googlePerson, {
    iss: 'https://accounts.google.com',
    aud: 'our-client-id',
    exp: hour(),
    nonce: address.searchParams.get('nonce'),
    email_verified: true,
    ...person,
    ...changes,
  });
  const given = state ?? address.searchParams.get('state');
  const answer = await who.get(`/auth/google/callback?code=abc&state=${given}`);
  assert.equal(answer.status, 302);
  return answer.headers.get('location').replace('http://site.test', '');
}

const meera = { sub: 'g-1', email: 'Meera@Example.com', name: 'Meera Rao' };

test('a new person gets an account, and the same one next time', async () => {
  const one = browser();
  assert.equal(await comeBack(one, meera), '/profile?welcome=yes');
  const { user } = (await one.get('/auth/me')).body;
  assert.equal(user.email, 'meera@example.com');
  assert.equal(user.hasPassword, false);
  assert.equal(user.needsEmailCheck, false);

  const two = browser();
  assert.equal(await comeBack(two, meera, { next: '/groups' }), '/groups');
  assert.equal((await two.get('/auth/me')).body.user.id, user.id);
  assert.equal(await comeBack(browser(), meera, { next: '//evil.test' }), '/dashboard');
  assert.equal(await comeBack(browser(), meera, { next: 'https://evil.test' }), '/dashboard');

  // Without a password they can set one, or delete the account by typing the email.
  assert.equal(
    (await browser().post('/auth/login', { email: 'meera@example.com', password: 'x' })).status,
    401,
  );
  assert.equal((await one.post('/me/password', { password: 'my-first-password' })).status, 200);
  assert.equal((await one.post('/me/password', { password: 'my-next-password' })).status, 400);
  const login = { email: 'meera@example.com', password: 'my-first-password' };
  assert.equal((await browser().post('/auth/login', login)).status, 200);

  const other = browser();
  await comeBack(other, { sub: 'g-2', email: 'g2@example.com', name: 'G Two' });
  assert.equal((await other.delete('/me', {})).status, 400);
  assert.equal((await other.delete('/me', { email: 'g2@example.com' })).status, 200);
});

test('an account with a confirmed email is joined, and keeps its password', async () => {
  const member = await newMember();
  const same = browser();
  assert.equal(await comeBack(same, { sub: 'g-3', email: member.email, name: 'M' }), '/dashboard');
  assert.equal((await same.get('/auth/me')).body.user.id, member.id);
  const login = { email: member.email, password: 'good-password' };
  assert.equal((await browser().post('/auth/login', login)).status, 200);
  const wrong = await comeBack(browser(), { sub: 'g-other', email: member.email, name: 'M' });
  assert.equal(wrong, '/login?problem=google', 'another Google account with the same address');
});

test('someone who signed up with a stranger’s email loses it to the real owner', async () => {
  const thief = await newMember({ verified: false });
  const owner = browser();
  await comeBack(owner, { sub: 'g-4', email: thief.email, name: 'Real Owner' });
  assert.equal((await owner.get('/auth/me')).body.user.id, thief.id);
  assert.equal((await thief.get('/auth/me')).body.user, null, 'logged out');
  const login = { email: thief.email, password: 'good-password' };
  assert.equal((await browser().post('/auth/login', login)).status, 401, 'old password is gone');
});

test('wrong answers from Google are refused', async () => {
  const person = { sub: 'g-5', email: 'g5@example.com', name: 'G Five' };
  for (const change of [
    { state: 'made-up' },
    { nonce: 'old' },
    { aud: 'another-website' },
    { iss: 'https://evil.test' },
    { exp: 1000 },
    { email_verified: false },
  ]) {
    const who = browser();
    assert.equal(await comeBack(who, person, change), '/login?problem=google');
    assert.equal((await who.get('/auth/me')).body.user, null);
  }
  const noCookie = await browser().get('/auth/google/callback?code=abc&state=');
  assert.match(noCookie.headers.get('location'), /problem=google/);

  const blocked = browser();
  await comeBack(blocked, person);
  const { id } = (await blocked.get('/auth/me')).body.user;
  await (await newAdmin()).patch(`/admin/members/${id}`, { blocked: true });
  assert.equal(await comeBack(browser(), person), '/login?problem=closed');
});
