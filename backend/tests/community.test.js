import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import sharp from 'sharp';
import { browser, newAdmin, newMember } from './helpers.js';

let admin;
let photo;
const pdf = Buffer.from('%PDF-1.4 test');

function form(values, field, file, type, name = 'photo.jpg') {
  const data = new FormData();
  Object.entries(values).forEach(([key, value]) => data.set(key, value));
  if (file) data.set(field, new Blob([file], { type }), name);
  return data;
}

before(async () => {
  admin = await newAdmin();
  photo = await sharp({ create: { width: 900, height: 600, channels: 3, background: '#37a' } })
    .withExif({ IFD0: { Make: 'SecretPhone' } })
    .jpeg()
    .toBuffer();
});

const publish = (path) => admin.post(`${path}/check`, { approve: true });

test('groups: photo and PDF with a post', async () => {
  const writer = await newMember();
  const withPhoto = form({ text: 'Look at this drain' }, 'file', photo, 'image/jpeg');
  const { id } = (await writer.post('/groups/water/posts', withPhoto)).body;
  const withPdf = form(
    { text: 'Our plan for the lane' },
    'file',
    pdf,
    'application/pdf',
    'योजना.pdf',
  );
  const second = (await writer.post('/groups/water/posts', withPdf)).body;
  await writer.post('/groups/water/posts', { text: 'Only words here' });
  const fake = form({ text: 'Not a picture' }, 'file', Buffer.from('<svg/>'), 'image/png');
  assert.equal((await writer.post('/groups/water/posts', fake)).status, 400);

  assert.equal((await browser().get('/groups/water/posts?only=files')).body.items.length, 0);
  await publish(`/admin/posts/${id}`);
  await publish(`/admin/posts/${second.id}`);
  const { items } = (await browser().get('/groups/water/posts?only=files')).body;
  assert.equal(items.length, 2);
  assert.equal(items[0].file.name, 'योजना.pdf');
  const file = await browser().get(items[1].file.url.replace('/api', ''));
  assert.equal(file.headers.get('content-type'), 'image/webp');
  assert.equal((await sharp(file.body).metadata()).exif, undefined);

  await writer.delete(`/groups/posts/${id}`);
  assert.equal((await browser().get(items[1].file.url.replace('/api', ''))).status, 404);
});

test('groups: comments wait for a check unless the team turns that off', async () => {
  const writer = await newMember();
  const reader = await newMember();
  const outsider = await newMember({ problems: ['clean'] });
  const { id } = (await writer.post('/groups/water/posts', { text: 'Who can help here?' })).body;
  const path = `/groups/posts/${id}/comments`;
  assert.equal((await reader.post(path, { text: 'I can' })).status, 404, 'post is not online yet');
  await publish(`/admin/posts/${id}`);

  assert.equal((await outsider.post(path, { text: 'I can' })).status, 403);
  assert.equal((await browser().post(path, { text: 'I can' })).status, 401);
  const sent = await reader.post(path, { text: 'I can on Sunday' });
  assert.equal(sent.status, 201);
  assert.equal(sent.body.item.isMine, true);
  assert.equal((await reader.get(path)).body.items.length, 1);
  assert.equal((await writer.get(path)).body.items.length, 0, 'others do not see it yet');
  assert.ok((await admin.get('/admin/overview')).body.postsWaiting > 0);
  await publish(`/admin/comments/${sent.body.item.id}`);
  const [seen] = (await browser().get(path)).body.items;
  assert.equal(seen.text, 'I can on Sunday');
  assert.equal(JSON.stringify(seen).includes('@'), false, 'no contact details');
  const list = (await browser().get('/groups/water/posts')).body.items;
  assert.equal(list.find((post) => post.id === id).comments, 1);

  const { settings } = (await admin.get('/admin/settings')).body;
  await admin.put('/admin/settings', { ...settings, checkComments: false });
  const direct = await reader.post(path, { text: 'Me too' });
  assert.equal(direct.body.item.status, 'approved');
  await admin.put('/admin/settings', { ...settings, checkComments: true });

  assert.equal((await writer.delete(`/groups/comments/${direct.body.item.id}`)).status, 404);
  assert.equal((await reader.delete(`/groups/comments/${direct.body.item.id}`)).status, 200);
});

test('groups: the member list is for members and respects their choice', async () => {
  const member = await newMember({ name: 'Kiran Bedi Rao', problems: ['roads'], area: 'Sector 9' });
  const hidden = await newMember({ name: 'Hidden Person', problems: ['roads'] });
  await hidden.patch('/me', { showOnLeaderboard: false });
  assert.equal((await browser().get('/groups/roads/members')).status, 401);
  assert.equal(
    (await (await newMember({ problems: ['air'] })).get('/groups/roads/members')).status,
    403,
  );
  const { items } = (await member.get('/groups/roads/members')).body;
  assert.deepEqual(
    items.map((item) => item.name),
    ['Kiran R.'],
  );
  assert.equal(JSON.stringify(items).includes('@'), false);
});

test('an organisation is shown only after the team has checked it', async () => {
  const member = await newMember({ from: 'NGOs' });
  const details = { name: 'Clean Lanes Trust', title: 'Manager', website: 'https://example.org' };
  assert.equal((await member.put('/me/organisation', { ...details, website: 'x' })).status, 400);
  const saved = (await member.put('/me/organisation', details)).body.user;
  assert.equal(saved.organisationStatus, 'pending');
  const { id } = (await member.post('/groups/water/posts', { text: 'We clean on Friday' })).body;
  await publish(`/admin/posts/${id}`);
  const shownName = async () =>
    (await browser().get('/groups/water/posts')).body.items.find((post) => post.id === id)
      .organisation;
  assert.equal(await shownName(), '');

  const waiting = (await admin.get('/admin/members?organisation=pending')).body.items;
  assert.deepEqual(
    waiting.map((item) => item.id),
    [member.id],
  );
  const path = `/admin/members/${member.id}/organisation`;
  assert.equal((await admin.post(path, { approve: false })).status, 400, 'needs a reason');
  assert.equal((await admin.post(path, { approve: true })).status, 200);
  assert.equal((await admin.post(path, { approve: true })).status, 409);
  assert.equal(await shownName(), 'Clean Lanes Trust');

  await member.patch('/me', { from: 'Government' });
  assert.equal(await shownName(), '', 'another kind is checked again');
  assert.equal((await member.delete('/me/organisation')).body.user.organisation, null);
  assert.equal((await member.patch('/me', { organisationStatus: 'verified' })).status, 400);
});

const text = 'We want to clean the lane behind the market.\n\nEvery Sunday at seven, for one hour.';

test('campaigns: check, support and change', async () => {
  const member = await newMember({ name: 'Leela Nair' });
  const values = { kind: 'campaign', title: 'Clean the market lane', problem: 'clean', text };
  assert.equal((await member.post('/me/ideas', { ...values, text: 'short' })).status, 400);
  assert.equal((await browser().post('/me/ideas', values)).status, 401);
  const { item } = (await member.post('/me/ideas', values)).body;
  assert.equal(item.status, 'pending');
  assert.equal((await browser().get('/ideas')).body.items.length, 0);
  assert.equal((await member.put(`/ideas/${item.id}/support`)).status, 404, 'not online yet');

  const path = `/admin/ideas/${item.id}`;
  await admin.post(`${path}/check`, { approve: false, reason: 'Which market?' });
  assert.equal((await member.get('/me/ideas')).body.items[0].reason, 'Which market?');
  const changed = form({ ...values, title: 'Clean the Sadar lane' }, 'photo', photo, 'image/jpeg');
  assert.equal((await member.put(`/me/ideas/${item.id}`, changed)).body.item.status, 'pending');
  await publish(path);
  const [shown] = (await browser().get('/ideas')).body.items;
  assert.equal(shown.title, 'Clean the Sadar lane');
  assert.equal(shown.author, 'Leela N.');
  assert.match(shown.photo, /^\/api\/files\//);
  assert.equal((await member.put(`/me/ideas/${item.id}`, values)).status, 409, 'online already');

  const friend = await newMember();
  await friend.put(`/ideas/${item.id}/support`);
  const twice = (await friend.put(`/ideas/${item.id}/support`)).body;
  assert.deepEqual(twice, { supporters: 1, isSupported: true });
  assert.equal((await browser().get(`/ideas/${item.id}/support`)).body.isSupported, false);
  assert.equal((await friend.delete(`/ideas/${item.id}/support`)).body.supporters, 0);

  assert.equal((await friend.delete(`/me/ideas/${item.id}`)).status, 404);
  assert.equal((await member.delete(`/me/ideas/${item.id}`)).status, 200);
  assert.equal((await browser().get(shown.photo.replace('/api', ''))).status, 404);
});

test('a blog becomes a news article, and leaves with its writer', async () => {
  const member = await newMember({ name: 'Dev Anand Rao' });
  const values = { kind: 'blog', title: 'One year at the lake', problem: 'green', text };
  assert.equal((await member.post('/me/ideas', values)).status, 400, 'needs a photo');
  const { item } = (await member.post('/me/ideas', form(values, 'photo', photo, 'image/jpeg')))
    .body;
  await publish(`/admin/ideas/${item.id}`);
  const find = async () =>
    (await browser().get('/content/articles')).body.items.find((one) => one.title === values.title);
  const article = await find();
  assert.equal(article.author, 'Dev Anand Rao');
  assert.equal(article.body.length, 2);
  assert.equal((await browser().get('/ideas')).body.items.length, 0);

  const path = `/admin/ideas/${item.id}/check`;
  await admin.post(path, { approve: false, reason: 'Please add the date' });
  assert.equal(await find(), undefined);
  await member.put(`/me/ideas/${item.id}`, { ...values, title: 'Two years at the lake' });
  await admin.post(path, { approve: true });
  const titles = (await browser().get('/content/articles')).body.items.map((one) => one.title);
  assert.ok(titles.includes('Two years at the lake'), 'the changed words are online');
  assert.equal(titles.includes(values.title), false, 'and there is only one article');
  await member.delete('/me', { password: 'good-password' });
  const left = (await browser().get('/content/articles')).body.items;
  assert.equal(
    left.some((one) => one.title.includes('at the lake')),
    false,
  );
});

test('events: a member sees and gives back their seats', async () => {
  const event = {
    title: 'Lake walk',
    problem: 'green',
    dateLabel: '5 January 2030',
    endsAt: '2030-01-05T12:00:00Z',
    place: 'Sultanpur',
    image: '/images/site/pond.jpg',
    summary: 'A walk',
    body: [{ type: 'p', text: 'Bring water.' }],
    published: true,
  };
  const { slug } = (await admin.post('/admin/content/events', event)).body.item;
  const member = await newMember();
  await member.post(`/events/${slug}/rsvp`, { name: 'Friend', email: 'other@example.com' });
  const { items } = (await member.get('/me/events')).body;
  assert.equal(items[0].title, 'Lake walk');
  assert.equal((await (await newMember()).delete(`/me/events/${items[0].id}`)).status, 404);
  assert.equal((await member.delete(`/me/events/${items[0].id}`)).status, 200);
  assert.equal((await member.get('/me/events')).body.items.length, 0);
});

test('the ledger is content that the team keeps', async () => {
  const entry = {
    direction: 'in',
    title: 'A resident of Sector 45',
    date: '2026-12-01',
    amount: 100,
  };
  assert.equal((await admin.post('/admin/content/ledger', { ...entry, amount: 0 })).status, 400);
  const saved = await admin.post('/admin/content/ledger', {
    ...entry,
    source: 'Residents',
    published: true,
  });
  assert.equal(saved.status, 201);
  assert.equal((await browser().get('/content/ledger')).body.items[0].amount, 100);
});
