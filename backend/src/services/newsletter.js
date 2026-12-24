import { randomBytes } from 'node:crypto';
import { env } from '../config/env.js';
import { resources } from '../content/resources.js';
import { Delivery, Mailing } from '../models/Mailing.js';
import { Subscriber } from '../models/Subscriber.js';
import { pageLink, sendMail } from './mail.js';

const issues = resources.newsletters.Model;
const MINUTES_BETWEEN_MAILS = 10;
const MOST_FAILURES = 5;

const leaveLink = (key) => pageLink(`/unsubscribe?key=${key}`);

// ---------- Joining ----------

// Without an email server nobody could confirm, so the address goes on the list at once.
export async function addReader(email) {
  await Subscriber.updateOne(
    { email },
    {
      $setOnInsert: { unsubscribeKey: randomBytes(24).toString('base64url'), active: false },
    },
    { upsert: true },
  );
  if (!env.hasMail) {
    await Subscriber.updateOne({ email }, { active: true, waiting: false });
    return;
  }
  // Pressing Subscribe again and again must not fill somebody's inbox.
  const reader = await Subscriber.findOneAndUpdate(
    {
      email,
      $or: [
        { mailedAt: null },
        { mailedAt: { $lt: new Date(Date.now() - MINUTES_BETWEEN_MAILS * 60_000) } },
      ],
    },
    [{ $set: { mailedAt: '$$NOW', waiting: { $not: ['$active'] } } }],
    { returnDocument: 'after', updatePipeline: true },
  ).select('+unsubscribeKey');
  if (!reader) return;
  if (reader.active) {
    sendMail({
      to: email,
      title: 'You are already on the list',
      lines: ['You already get our newsletter, so there is nothing to do.'],
      leave: leaveLink(reader.unsubscribeKey),
    });
    return;
  }
  sendMail({
    to: email,
    title: 'One click to get The Gurugram Monthly',
    lines: [
      'Please press the button to get The Gurugram Monthly, the digest of Give Back To Gurugram, once a month.',
      'If you did not ask for this, ignore this email. You will not get anything else.',
    ],
    button: {
      label: 'Yes, send it to me',
      url: pageLink(`/newsletter?key=${reader.unsubscribeKey}`),
    },
  });
}

export async function confirmReader(key) {
  const reader = await Subscriber.findOneAndUpdate(
    { unsubscribeKey: key },
    { active: true, waiting: false },
    { returnDocument: 'before' },
  );
  if (!reader) return false;
  if (!reader.active) {
    const latest = await issues.findOne({ published: true }).sort({ date: -1 });
    sendMail({
      to: reader.email,
      title: 'Welcome to The Gurugram Monthly',
      lines: [
        'Once a month you get a short email: what happened in the city, who stepped up and what changed.',
        latest && 'Until then, here is the latest issue.',
      ].filter(Boolean),
      button: latest
        ? { label: latest.title, url: pageLink(`/newsletters/${latest.slug}`) }
        : { label: 'Read city news', url: pageLink('/news') },
      leave: leaveLink(key),
    });
  }
  return true;
}

// ---------- Sending an issue ----------

export const ISSUE_PARTS = [
  ['happened', 'What happened this month'],
  ['steppedUp', 'Who stepped up'],
  ['changed', 'What changed'],
];

const toAddress = (href) => (href.startsWith('/') ? pageLink(href) : href);

// Always marked as such, so that readers can tell it from the news.
const sponsorOf = ({ sponsorName, sponsorText, sponsorLink }) =>
  sponsorName ? [{ title: sponsorName, text: sponsorText || '', href: sponsorLink }] : [];

const issueMail = (issue, to, key) => ({
  to,
  title: issue.title,
  lines: [issue.intro],
  image: issue.image && toAddress(issue.image),
  sections: [
    ...ISSUE_PARTS.map(([name, title]) => ({ title, items: issue[name] })),
    { title: 'Supported by', items: sponsorOf(issue) },
  ]
    .filter((section) => section.items.length > 0)
    .map(({ title, items }) => ({
      title,
      items: items.map((item) => ({ ...item, href: item.href && toAddress(item.href) })),
    })),
  button: { label: 'Read it on the website', url: pageLink(`/newsletters/${issue.slug}`) },
  leave: key ? leaveLink(key) : undefined,
  leaveAtOnce: key ? pageLink(`/api/newsletter/unsubscribe?key=${key}`) : undefined,
});

export const sendTest = (issue, to) => {
  const mail = issueMail(issue, to);
  return sendMail({ ...mail, title: `Test: ${mail.title}` });
};

const running = new Set();

// One reader after the other. Each is written down before the email goes, so a restart in the
// middle carries on with the next one. Stops when the mail server keeps refusing.
export async function carryOn(mailing) {
  const id = String(mailing.issue);
  if (running.has(id)) return;
  running.add(id);
  try {
    const issue = await issues.findById(mailing.issue).lean();
    let failures = 0; // in a row
    let refused = 0;
    let last = null;
    while (issue && failures < MOST_FAILURES) {
      const reader = await Subscriber.findOne({ active: true, ...(last && { _id: { $gt: last } }) })
        .sort({ _id: 1 })
        .select('+unsubscribeKey');
      if (!reader) break;
      last = reader._id;
      const pair = { issue: issue._id, subscriber: reader._id };
      if (await Delivery.exists(pair)) continue;
      await Delivery.create(pair);
      if (await sendMail(issueMail(issue, reader.email, reader.unsubscribeKey))) {
        failures = 0;
        await Mailing.updateOne({ _id: mailing._id }, { $inc: { sent: 1 } });
      } else {
        failures += 1;
        refused += 1;
        await Delivery.deleteOne(pair); // "Carry on" tries this reader again
      }
      if (!env.isTest) await new Promise((resolve) => setTimeout(resolve, env.MAIL_PAUSE_MS));
    }
    await Mailing.updateOne({ _id: mailing._id }, { status: refused === 0 ? 'done' : 'stopped' });
  } catch (error) {
    console.error('Newsletter stopped:', error.message);
    await Mailing.updateOne({ _id: mailing._id }, { status: 'stopped' }).catch(() => {});
  } finally {
    running.delete(id);
  }
}

// After a restart of the server.
export async function carryOnAll() {
  if (!env.hasMail) return;
  for (const mailing of await Mailing.find({ status: 'sending' })) carryOn(mailing);
}
