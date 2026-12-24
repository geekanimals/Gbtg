import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import sharp from 'sharp';
import { browser, newAdmin, newMember, waitForMail } from './helpers.js';

let admin;
let photo;
const today = () => new Date().toISOString().slice(0, 10);

function proof(values = {}, file = photo) {
  const form = new FormData();
  const all = {
    task: 'photo-task',
    place: 'Sector 45 market',
    date: today(),
    note: 'Water near the gate',
    ...values,
  };
  Object.entries(all).forEach(([name, value]) => form.set(name, value));
  if (file) form.set('photo', new Blob([file], { type: 'image/jpeg' }), 'photo.jpg');
  return form;
}

before(async () => {
  admin = await newAdmin();
  photo = await sharp({ create: { width: 3000, height: 2000, channels: 3, background: '#3a7' } })
    .withExif({ IFD0: { Make: 'SecretPhone' } })
    .jpeg()
    .toBuffer();
  const task = {
    title: 'Photo task',
    problem: 'water',
    points: 20,
    icon: 'camera',
    text: 'Take a photo',
    needsPhoto: true,
    repeatable: true,
    published: true,
  };
  assert.equal((await admin.post('/admin/content/tasks', task)).status, 201);
  await admin.post('/admin/content/tasks', {
    ...task,
    title: 'One time task',
    points: 10,
    needsPhoto: false,
    repeatable: false,
  });
});

test('proof, check, points and leaderboard', async () => {
  const member = await newMember({ name: 'Ravi Kumar', area: 'Sector 14' });
  const sent = await member.post('/me/proofs', proof());
  assert.equal(sent.status, 201);
  assert.equal(sent.body.proof.photo, undefined);
  assert.equal((await member.post('/me/proofs', proof())).status, 409, 'one at a time');
  assert.equal((await member.get('/me/overview')).body.points, 0, 'no points before the check');

  const { id } = sent.body.proof;
  const waiting = await admin.get('/admin/proofs');
  assert.ok(waiting.body.items.some((item) => item.id === id && item.user.name === 'Ravi Kumar'));

  // Ten people press Approve at the same moment: points are given once.
  const clicks = await Promise.all(
    Array.from({ length: 10 }, () => admin.post(`/admin/proofs/${id}/check`, { approve: true })),
  );
  assert.equal(clicks.filter((click) => click.status === 200).length, 1);
  const overview = (await member.get('/me/overview')).body;
  assert.equal(overview.points, 20);
  assert.equal(overview.tasksDone, 1);
  assert.equal(overview.rank, 1);
  await waitForMail(
    (mail) => mail.to.includes(member.email) && mail.text.includes('You earned 20 points'),
  );

  for (const period of ['week', 'month', 'all']) {
    const board = (await browser().get(`/leaderboard?period=${period}`)).body.items;
    const row = board.find((item) => item.id === member.id);
    assert.equal(row.points, 20, period);
    assert.equal(row.name, 'Ravi K.', 'only the first letter of the last name is public');
    assert.equal(JSON.stringify(row).includes('example.com'), false);
  }

  // Sending an approved proof back takes the points away.
  assert.equal(
    (await admin.post(`/admin/proofs/${id}/check`, { approve: false })).status,
    400,
    'needs a reason',
  );
  assert.equal(
    (await admin.post(`/admin/proofs/${id}/check`, { approve: false, reason: 'Wrong place' }))
      .status,
    200,
  );
  assert.equal((await member.get('/me/overview')).body.points, 0);
  assert.equal((await member.get('/me/proofs')).body.items[0].reason, 'Wrong place');
});

test('proof photos are private and lose their hidden details', async () => {
  const member = await newMember();
  const { id } = (await member.post('/me/proofs', proof())).body.proof;
  const mine = await member.get(`/me/proofs/${id}/photo`);
  assert.equal(mine.headers.get('content-type'), 'image/webp');
  const details = await sharp(mine.body).metadata();
  assert.ok(details.width <= 1800);
  assert.equal(details.exif, undefined);
  assert.equal((await admin.get(`/admin/proofs/${id}/photo`)).status, 200);
  assert.equal((await (await newMember()).get(`/me/proofs/${id}/photo`)).status, 404);
  assert.equal((await browser().get(`/admin/proofs/${id}/photo`)).status, 401);
  assert.equal((await browser().get('/files/..%2Fproof%2Fx.webp')).status, 404);
});

test('proof rules', async () => {
  const member = await newMember();
  assert.equal((await member.post('/me/proofs', proof({}, null))).status, 400, 'photo needed');
  assert.equal(
    (await member.post('/me/proofs', proof({}, Buffer.from('<script>')))).status,
    400,
    'not a photo',
  );
  assert.equal(
    (await member.post('/me/proofs', proof({ date: '2099-01-01' }))).status,
    400,
    'future',
  );
  assert.equal((await member.post('/me/proofs', proof({ task: 'nope' }))).status, 404);
  assert.equal(
    (await member.post('/me/proofs', proof({}, Buffer.alloc(11 * 1024 * 1024)))).status,
    413,
    'too big',
  );
  assert.equal((await browser().post('/me/proofs', proof())).status, 401);
  assert.equal(
    (await (await newMember({ verified: false })).post('/me/proofs', proof())).status,
    403,
  );

  const once = proof({ task: 'one-time-task' }, null);
  const { id } = (await member.post('/me/proofs', once)).body.proof;
  await admin.post(`/admin/proofs/${id}/check`, { approve: true });
  assert.equal((await member.post('/me/proofs', once)).status, 409, 'only once');
});

test('an editor cannot approve their own proof', async () => {
  const editor = await newMember();
  await admin.patch(`/admin/members/${editor.id}`, { role: 'editor' });
  const { id } = (await editor.post('/me/proofs', proof())).body.proof;
  assert.equal((await editor.post(`/admin/proofs/${id}/check`, { approve: true })).status, 403);
});

test('hidden members are not on the leaderboard', async () => {
  const member = await newMember();
  const { id } = (await member.post('/me/proofs', proof())).body.proof;
  await admin.post(`/admin/proofs/${id}/check`, { approve: true });
  await member.patch('/me', { showOnLeaderboard: false });
  const board = (await browser().get('/leaderboard')).body.items;
  assert.equal(
    board.some((row) => row.id === member.id),
    false,
  );
});

test('group posts are seen by others only after a check', async () => {
  const writer = await newMember({ problems: ['clean'] });
  const reader = await newMember();
  assert.equal((await writer.post('/groups/water/posts', { text: 'Not my group' })).status, 403);
  assert.equal((await writer.put('/groups/water/membership')).status, 200);
  const { id } = (
    await writer.post('/groups/water/posts', {
      text: 'Drain blocked near gate 2',
      place: 'Sector 9',
    })
  ).body;

  const seenBy = async (who) =>
    (await who.get('/groups/water/posts')).body.items.find((post) => post.id === id);
  assert.equal((await seenBy(writer)).status, 'pending');
  assert.equal(await seenBy(reader), undefined);
  assert.equal((await admin.post(`/admin/posts/${id}/check`, { approve: true })).status, 200);
  assert.equal((await seenBy(browser())).author, 'Member N.');
  assert.equal((await reader.delete(`/groups/posts/${id}`)).status, 404);
  assert.equal((await writer.delete(`/groups/posts/${id}`)).status, 200);
  assert.ok((await browser().get('/groups')).body.groups.water.members > 0);
  assert.equal((await browser().get('/groups/moon/posts')).status, 404);
});

test('deleting a member removes proofs, photos and posts', async () => {
  const member = await newMember();
  const { id } = (await member.post('/me/proofs', proof())).body.proof;
  await member.post('/groups/water/posts', { text: 'I will be gone soon' });
  assert.equal((await admin.delete(`/admin/members/${member.id}`)).status, 200);
  assert.equal((await admin.get(`/admin/proofs/${id}/photo`)).status, 404);
  const posts = (await admin.get('/admin/posts')).body.items;
  assert.equal(
    posts.some((post) => post.text === 'I will be gone soon'),
    false,
  );
});
