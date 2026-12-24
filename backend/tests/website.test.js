import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import sharp from 'sharp';
import { browser, mails, newAdmin, waitForMail } from './helpers.js';

let admin;
before(async () => {
  admin = await newAdmin();
});

const event = {
  title: 'Lake clean-up',
  problem: 'clean',
  dateLabel: '1 January 2099',
  endsAt: '2099-01-01T10:00:00Z',
  place: 'Sultanpur',
  image: '/images/a.jpg',
  summary: 'Come along',
  body: [{ type: 'p', text: 'Bring gloves' }],
  published: true,
};

test('every form is saved, mailed to the team and can be handled', async () => {
  const forms = {
    involve: { name: 'Asha', email: 'a1@example.com', interest: 'Volunteer', message: 'Hello' },
    partner: { group: 'NGOs', organisation: 'Org', name: 'Asha', email: 'a2@example.com' },
    neighbourhood: {
      neighbourhood: 'Block C',
      type: 'RWA',
      name: 'Asha',
      phone: '98765 43210',
      need: 'Drains',
    },
    'host-event': { name: 'Asha', phone: '98765 43210', plan: 'A walk' },
    hero: { hero: 'Ravi', why: 'Plants trees', name: 'Asha', email: 'a3@example.com' },
    donation: {
      often: 'One time',
      amount: '₹500',
      support: 'Clean',
      name: 'Asha',
      email: 'a4@example.com',
    },
    gateway: { name: 'Org', email: 'a5@example.com', role: 'NGO', gives: 'Time' },
    'print-copy': {
      name: 'Asha',
      email: 'a7@example.com',
      phone: '98765 43210',
      address: 'Block C, Sector 45',
      copies: '1',
    },
    volunteer: { name: 'A', email: 'b1@example.com', who: 'Senior', interest: 'Water', area: '45' },
    visitor: {
      name: 'A',
      email: 'b2@example.com',
      want: 'A guide',
      when: 'March',
      message: 'Lakes',
    },
    host: {
      name: 'A',
      email: 'b3@example.com',
      phone: '98765 43210',
      offer: 'A walk or tour',
      area: '45',
      message: 'Old city',
    },
    anthem: { name: 'A', email: 'b4@example.com', video: 'https://example.org/v' },
    city: { name: 'A', email: 'b5@example.com', city: 'Pune', team: 'Three', message: 'Water' },
    business: {
      business: 'Café',
      kind: 'Food and drink',
      name: 'A',
      email: 'b6@example.com',
      phone: '98765 43210',
      area: '45',
    },
    press: { name: 'A', outlet: 'Daily', email: 'b7@example.com', message: 'A story' },
    sandbox: { name: 'Team', email: 'a6@example.com', challenge: 'Water', solution: 'Sensors' },
  };
  for (const [type, values] of Object.entries(forms)) {
    assert.equal((await browser().post('/requests', { type, values })).status, 201, type);
    const missing = await browser().post('/requests', { type, values: {} });
    assert.equal(missing.status, 400, type);
    assert.ok(missing.body.fields.name);
  }
  assert.equal((await browser().post('/requests', { type: 'nope', values: {} })).status, 400);

  const mail = await waitForMail(
    (m) => m.to.includes('team@example.com') && m.text.includes('Local hero'),
  );
  assert.match(mail.text, /Reply-To: a3@example.com/i);
  await waitForMail((m) => m.to.includes('a3@example.com'));

  const { items } = (await admin.get('/admin/requests')).body;
  assert.equal(items.length, Object.keys(forms).length);
  const changed = await admin.patch(`/admin/requests/${items[0].id}`, {
    status: 'done',
    note: 'Called her',
  });
  assert.equal(changed.body.item.notes[0].text, 'Called her');
  assert.equal(
    (await admin.get('/admin/requests?status=new')).body.items.length,
    Object.keys(forms).length - 1,
  );
  assert.equal((await admin.get('/admin/requests?search=drains')).body.items.length, 1);
  assert.equal((await admin.get('/admin/requests?search=.*(')).body.items.length, 0);

  const first = (await admin.get('/admin/requests?limit=8')).body;
  const second = (await admin.get(`/admin/requests?limit=8&before=${first.next}`)).body;
  assert.equal(
    new Set([...first.items, ...second.items].map((item) => item.id)).size,
    Object.keys(forms).length,
  );
  assert.equal(second.next, null);
});

test('robots and formulas in CSV files do no harm', async () => {
  const values = {
    name: '=HYPERLINK("x")',
    email: 'csv@example.com',
    interest: 'Help',
    message: 'Hi',
  };
  await browser().post('/requests', { type: 'involve', values });
  await browser().post('/requests', {
    type: 'involve',
    values: { ...values, name: 'Robot' },
    website: 'spam.com',
  });
  const csv = (await admin.get('/admin/requests.csv')).body.toString();
  assert.ok(csv.includes(`"'=HYPERLINK(""x"")"`));
  assert.equal(csv.includes('Robot'), false);
});

const mailTo = (email, words) =>
  waitForMail((mail) => mail.to.includes(email) && mail.text.includes(words));
const keyIn = (mail) => mail.text.match(/key=([\w-]+)/)[1];

test('newsletter: confirm, welcome and leave', async () => {
  const reader = { email: 'news@example.com' };
  const answer = await browser().post('/newsletter', { email: 'News@example.com' });
  assert.deepEqual(answer.body, { ok: true, needsConfirm: true });
  const key = keyIn(await mailTo(reader.email, 'Yes, send it to me'));
  const [item] = (await admin.get('/admin/subscribers')).body.items;
  assert.equal(item.active, false, 'not on the list before the click');
  assert.equal(item.waiting, true);
  assert.equal(item.unsubscribeKey, undefined);

  const mailsBefore = mails.length;
  await browser().post('/newsletter', reader);
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.equal(mails.length, mailsBefore, 'no second email within ten minutes');

  assert.equal((await browser().post('/newsletter/confirm', { key: 'made-up-key' })).status, 404);
  assert.equal((await browser().post('/newsletter/confirm', { key })).status, 200);
  await mailTo(reader.email, 'Welcome');
  assert.ok((await admin.get('/admin/subscribers.csv')).body.toString().includes('news@'));

  assert.equal((await browser().post(`/newsletter/unsubscribe?key=${key}`)).status, 200);
  const file = (await admin.get('/admin/subscribers.csv')).body.toString();
  assert.equal(file.includes('news@'), false);
});

test('newsletter: an issue goes once to every reader', async () => {
  const { Subscriber } = await import('../src/models/Subscriber.js');
  const emails = Array.from({ length: 5 }, (_, i) => `reader${i}@example.com`);
  await Subscriber.insertMany([
    ...emails.map((email, i) => ({ email, unsubscribeKey: `reader-key-${i}` })),
    { email: 'waiting@example.com', active: false, waiting: true, unsubscribeKey: 'waiting-key' },
  ]);
  const { item } = (
    await admin.post('/admin/content/newsletters', {
      title: 'Gurugram in January',
      date: '2027-01-31',
      intro: 'A short month.',
      happened: [{ title: 'Lake walk', text: 'Forty people came.', href: '/events' }],
      sponsorName: 'Example Bank',
      sponsorText: 'From its CSR work.',
      changed: [{ title: 'A drain', text: 'It is open <again>.' }],
      published: false,
    })
  ).body;
  const path = `/admin/newsletters/${item.id}`;
  assert.equal((await browser().post(`${path}/send`)).status, 401);
  assert.equal((await admin.post(`${path}/test`, { email: 'boss@example.com' })).status, 200);
  await mailTo('boss@example.com', 'Test: Gurugram in January');
  assert.equal((await admin.post(`${path}/send`)).status, 409, 'not on the website yet');
  await admin.put(`/admin/content/newsletters/${item.id}`, {
    ...item,
    id: undefined,
    published: true,
    createdAt: undefined,
    updatedAt: undefined,
  });

  const clicks = await Promise.all([1, 2, 3].map(() => admin.post(`${path}/send`)));
  assert.equal(clicks.filter((click) => click.status === 200).length, 1);
  let issue;
  for (let tries = 0; tries < 100 && issue?.mailing?.status !== 'done'; tries += 1) {
    await new Promise((resolve) => setTimeout(resolve, 30));
    issue = (await admin.get('/admin/newsletters')).body.items.find((one) => one.id === item.id);
  }
  assert.equal(issue.mailing.sent, 5);
  const got = mails.filter((m) => m.text.includes('Subject: Gurugram in January'));
  assert.deepEqual(got.flatMap((mail) => mail.to).sort(), emails);
  assert.match(got[0].text, /List-Unsubscribe:\s+</);
  assert.ok(got[0].text.includes('&lt;again&gt;'));
  assert.ok(got[0].text.includes('SUPPORTED BY\r\n\r\nExample Bank'));
  assert.equal((await admin.post(`${path}/send`)).status, 409, 'never twice');
});

test('events: seats never go over the limit', async () => {
  const { item } = (await admin.post('/admin/content/events', { ...event, seats: 3 })).body;
  const answers = await Promise.all(
    Array.from({ length: 12 }, (_, i) =>
      browser().post(`/events/${item.slug}/rsvp`, {
        name: 'Guest',
        email: `guest${i}@example.com`,
      }),
    ),
  );
  assert.equal(answers.filter((answer) => answer.status === 201).length, 3);
  assert.equal((await browser().get(`/events/${item.slug}/seats`)).body.left, 0);
  const { items } = (await admin.get(`/admin/rsvps/${item.slug}`)).body;
  assert.equal(items.length, 3);
  const again = await browser().post(`/events/${item.slug}/rsvp`, {
    name: 'Guest',
    email: items[0].email,
  });
  assert.equal(again.status, 409);
  await waitForMail((m) => m.to.includes(items[0].email) && m.text.includes('Sultanpur'));

  assert.equal(
    (await admin.delete(`/admin/content/events/${item.id}`)).status,
    409,
    'people have seats',
  );
  await admin.put(`/admin/content/events/${item.id}`, { ...event, seats: 3, slug: 'new-address' });
  assert.equal((await admin.get('/admin/rsvps/new-address')).body.items.length, 3);

  await admin.put(`/admin/content/events/${item.id}`, {
    ...event,
    slug: 'new-address',
    endsAt: '2020-01-01',
  });
  const late = await browser().post('/events/new-address/rsvp', {
    name: 'Late',
    email: 'late@example.com',
  });
  assert.equal(late.status, 410);
});

test('content: add, change, hide and remove', async () => {
  const made = await admin.post('/admin/content/events', { ...event, title: 'Tree Walk' });
  assert.equal(made.body.item.slug, 'tree-walk');
  assert.equal(
    (await admin.post('/admin/content/events', { ...event, title: 'Tree Walk' })).body.item.slug,
    'tree-walk-2',
  );
  assert.equal(
    (await admin.post('/admin/content/events', { ...event, slug: 'tree-walk' })).status,
    409,
  );
  const { id } = made.body.item;

  assert.equal((await browser().get('/content/events/tree-walk')).body.item.title, 'Tree Walk');
  await admin.put(`/admin/content/events/${id}`, {
    ...event,
    title: 'Tree Walk',
    published: false,
  });
  assert.equal((await browser().get('/content/events/tree-walk')).status, 404);
  assert.equal(
    (await browser().get('/content/events')).body.items.some((e) => e.slug === 'tree-walk'),
    false,
  );
  assert.equal((await admin.delete(`/admin/content/events/${id}`)).status, 200);

  const bad = await admin.post('/admin/content/events', {
    ...event,
    title: '',
    image: 'javascript:alert(1)',
  });
  assert.equal(bad.status, 400);
  assert.ok(bad.body.fields.title && bad.body.fields.image);
  assert.equal(
    (await admin.post('/admin/content/missions', { title: 'x' })).status,
    403,
    'fixed list',
  );
  assert.equal((await admin.get('/admin/content/constructor')).status, 404);
  assert.equal((await browser().post('/admin/content/events', event)).status, 401);
});

test('pages: first content is added once, and pages can be changed but not removed', async () => {
  const { addFirstContent } = await import('../src/services/firstContent.js');
  await addFirstContent();
  const read = async (name) => (await browser().get(`/content/${name}`)).body.items;
  assert.equal((await read('problems')).length, 10);
  assert.equal((await read('page-heads')).length, 19);
  assert.equal((await read('home-page')).length, 1);

  // Every entry of every list can be opened and saved again without a change.
  const { resources } = (await admin.get('/admin/content')).body;
  for (const { name, fields } of resources) {
    const { items } = (await admin.get(`/admin/content/${name}`)).body;
    for (const { id } of items) {
      const { item } = (await admin.get(`/admin/content/${name}/${id}`)).body;
      const values = Object.fromEntries(fields.map((field) => [field.name, item[field.name]]));
      const saved = await admin.put(`/admin/content/${name}/${id}`, values);
      assert.equal(saved.status, 200, `${name}/${item.slug} ${JSON.stringify(saved.body)}`);
      const { updatedAt: _new, ...after } = saved.body.item;
      const { updatedAt: _old, ...before } = item;
      assert.deepEqual(after, before, `${name}/${item.slug}`);
    }
  }

  const [group] = (await admin.get('/admin/content/partner-groups')).body.items;
  await admin.delete(`/admin/content/partner-groups/${group.id}`);
  assert.deepEqual(await addFirstContent(), [], 'what the team removed does not come back');
  assert.equal((await read('partner-groups')).length, 15);

  // A new page of the website gets its texts, also in a database that was filled before.
  const { resources: lists } = await import('../src/content/resources.js');
  await lists['page-heads'].Model.deleteOne({ slug: 'ideas' });
  assert.deepEqual(await addFirstContent(), ['Top of each page: 1']);

  const [home] = (await admin.get('/admin/content/home-page')).body.items;
  assert.equal((await admin.delete(`/admin/content/home-page/${home.id}`)).status, 403);
  assert.equal((await admin.post('/admin/content/home-page', {})).status, 403);
  const [info] = (await admin.get('/admin/content/site-info')).body.items;
  const { item } = (await admin.get(`/admin/content/site-info/${info.id}`)).body;
  const { fields } = resources.find((resource) => resource.name === 'site-info');
  const values = Object.fromEntries(fields.map((field) => [field.name, item[field.name]]));
  const bad = await admin.put(`/admin/content/site-info/${info.id}`, {
    ...values,
    email: 'nope',
    songVideo: 'javascript:alert(1)',
    socials: [{ label: 'X', href: 'data:text/html,hi' }],
  });
  assert.deepEqual(
    Object.keys(bad.body.fields)
      .map((name) => name.split('.')[0])
      .sort(),
    ['email', 'socials', 'songVideo'],
  );
});

test('uploads: photos become WebP, PDFs stay, other files are refused', async () => {
  const send = (content, type) => {
    const form = new FormData();
    form.set('file', new Blob([content], { type }), 'file');
    return admin.post('/admin/uploads', form);
  };
  const png = await sharp({ create: { width: 50, height: 50, channels: 4, background: '#0000' } })
    .png()
    .toBuffer();
  const { url } = (await send(png, 'image/png')).body;
  const file = await browser().get(url.replace('/api', ''));
  assert.equal(file.headers.get('content-type'), 'image/webp');
  assert.match(file.headers.get('cache-control'), /immutable/);
  assert.equal((await send(Buffer.from('%PDF-1.4 test'), 'application/pdf')).status, 201);
  assert.equal((await send(Buffer.from('<html>'), 'application/pdf')).status, 400);
  assert.equal((await send(Buffer.from('<svg onload="x"/>'), 'image/png')).status, 400);
});

test('settings and history', async () => {
  const badges = [
    { name: 'A', level: 'Level A', points: 10 },
    { name: 'B', level: 'Level B', points: 20 },
    { name: 'C', level: 'Level C', points: 30 },
    { name: 'D', level: 'Level D', points: 40 },
  ];
  const rest = { firstLevel: 'Citizen', checkComments: true };
  const before = (await browser().get('/settings')).body;
  assert.equal(before.cityScore, null);
  assert.equal(before.badges[0].level, 'Contributor');
  assert.equal(before.googleLogin, true);
  assert.equal(
    (await admin.put('/admin/settings', { ...rest, cityScore: 140, badges })).status,
    400,
  );
  assert.equal(
    (
      await admin.put('/admin/settings', {
        ...rest,
        cityScore: 62,
        cityScoreNote: 'July audit',
        badges,
      })
    ).status,
    200,
  );
  assert.equal((await browser().get('/settings')).body.cityScore, 62);
  const { items } = (await admin.get('/admin/history')).body;
  assert.equal(items[0].action, 'Changed settings');
  assert.equal(items[0].by, 'test-admin');
});

test('errors never show inner details', async () => {
  assert.equal((await browser().get('/nothing')).status, 404);
  assert.equal((await admin.get('/admin/requests/../../../etc')).status, 404);
  assert.equal((await admin.patch('/admin/requests/not-an-id', {})).status, 400);
  const health = await browser().get('/health');
  assert.equal(health.body.ok, true);
  assert.equal(health.headers.get('x-powered-by'), null);
  assert.ok(mails.length > 0);
});
