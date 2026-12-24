import { env } from '../config/env.js';
import { resources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { Mailing } from '../models/Mailing.js';
import { Subscriber } from '../models/Subscriber.js';
import { record } from '../services/audit.js';
import { carryOn, sendTest } from '../services/newsletter.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { objectId } from '../utils/list.js';
import { emailCheck } from '../validators/account.js';

const issues = resources.newsletters.Model;

export async function list(_req, res) {
  const [items, mailings, readers] = await Promise.all([
    issues.find().sort({ date: -1 }).limit(60).select('title slug date published'),
    Mailing.find(),
    Subscriber.countDocuments({ active: true }),
  ]);
  res.json({
    readers,
    hasMail: env.hasMail,
    items: items.map((item) => ({
      ...item.toJSON(),
      mailing: mailings.find((mailing) => mailing.issue.equals(item._id)) || null,
    })),
  });
}

async function findIssue(req) {
  if (!env.hasMail) {
    throw new HttpError(409, 'Email is not set up yet. Fill in the SMTP lines in backend/.env.');
  }
  const issue = await issues.findById(check(objectId, req.params.id)).lean();
  if (!issue) throw notFound('This issue');
  return issue;
}

export async function test(req, res) {
  const { email } = check(emailCheck, req.body);
  if (!(await sendTest(await findIssue(req), email))) {
    throw new HttpError(502, 'The mail server did not accept this email.');
  }
  res.json({ ok: true });
}

// Starts sending, or carries on after it stopped.
export async function send(req, res) {
  const issue = await findIssue(req);
  if (!issue.published) throw new HttpError(409, 'Switch on “Show on the website” first.');
  const total = await Subscriber.countDocuments({ active: true });
  if (total === 0) throw new HttpError(409, 'Nobody is on the list yet.');

  let mailing;
  try {
    mailing = await Mailing.create({ issue: issue._id, total, by: req.staff.name });
  } catch (error) {
    if (error.code !== 11000) throw error;
    mailing = await Mailing.findOneAndUpdate(
      { issue: issue._id, status: 'stopped' },
      { status: 'sending' },
      { returnDocument: 'after' },
    );
    if (!mailing) throw new HttpError(409, 'This issue has been sent already.');
  }
  await record(req, 'Sent newsletter', issue.title, `${total} readers`);
  carryOn(mailing);
  res.json({ mailing });
}
