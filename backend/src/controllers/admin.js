import { z } from 'zod';
import { env } from '../config/env.js';
import { check } from '../middleware/validate.js';
import { AuditEntry } from '../models/AuditEntry.js';
import { FormRequest } from '../models/FormRequest.js';
import { Comment } from '../models/Comment.js';
import { Idea } from '../models/Idea.js';
import { Post } from '../models/Post.js';
import { Rsvp } from '../models/Rsvp.js';
import { Setting, getSettings } from '../models/Setting.js';
import { SUBMISSION_STATUSES, Submission } from '../models/Submission.js';
import { Subscriber } from '../models/Subscriber.js';
import { User } from '../models/User.js';
import { record } from '../services/audit.js';
import { pageLink, sendMail } from '../services/mail.js';
import { decide } from '../services/proofs.js';
import {
  ADMIN_COOKIE,
  MEMBER_COOKIE,
  endSession,
  isAdminLogin,
  startAdminSession,
} from '../services/session.js';
import { sendFile } from '../services/storage.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { findPage, listQuery, objectId } from '../utils/list.js';
import { decisionCheck, statusQuery } from '../validators/admin.js';

// ---------- Login with ADMIN_ID and ADMIN_PASSWORD from .env ----------

// Counts wrong tries from everywhere together, on top of the limit for each visitor.
const wrongTries = { count: 0, since: 0 };
const WINDOW = 15 * 60_000;
const MOST = 60;

export function login(req, res) {
  const { id, password } = check(
    z.object({
      id: z
        .string({ error: 'Please add the admin ID' })
        .trim()
        .min(1, 'Please add the admin ID')
        .max(200),
      password: z
        .string({ error: 'Please add the password' })
        .min(1, 'Please add the password')
        .max(500),
    }),
    req.body,
  );
  if (Date.now() - wrongTries.since > WINDOW)
    Object.assign(wrongTries, { count: 0, since: Date.now() });
  if (wrongTries.count >= MOST)
    throw new HttpError(429, 'Too many wrong tries. Please wait 15 minutes.');
  if (!isAdminLogin(id, password)) {
    wrongTries.count += 1;
    throw new HttpError(401, 'The ID or password is not right.');
  }
  startAdminSession(res);
  res.json({ staff: { name: id, role: 'admin', isOwner: true } });
}

export function logout(req, res) {
  endSession(res, ADMIN_COOKIE);
  // An editor is in the panel through the member login, so that ends too.
  if (req.staff && !req.staff.isOwner) endSession(res, MEMBER_COOKIE);
  res.json({ ok: true });
}

// The website asks with ?panel= whether this is the panel's address, so ADMIN_PATH is kept only here.
export const me = (req, res) =>
  res.json({
    staff: req.staff || null,
    isPanel: Boolean(env.ADMIN_PATH) && req.query.panel === env.ADMIN_PATH,
  });

// ---------- Overview ----------

export async function overview(req, res) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isAdmin = req.staff.role === 'admin';
  const [
    proofsWaiting,
    proofsToday,
    posts,
    comments,
    ideasWaiting,
    organisationsWaiting,
    members,
    newRequests,
    rsvps,
    subscribers,
  ] = await Promise.all([
    Submission.countDocuments({ status: 'pending' }),
    Submission.countDocuments({ status: 'approved' }).where('checkedAt').gte(today),
    Post.countDocuments({ status: 'pending' }),
    Comment.countDocuments({ status: 'pending' }),
    Idea.countDocuments({ status: 'pending' }),
    isAdmin ? User.countDocuments({ organisationStatus: 'pending' }) : null,
    isAdmin ? User.countDocuments() : null,
    isAdmin ? FormRequest.countDocuments({ status: 'new' }) : null,
    isAdmin ? Rsvp.countDocuments() : null,
    isAdmin ? Subscriber.countDocuments({ active: true }) : null,
  ]);
  res.json({
    proofsWaiting,
    proofsToday,
    posts,
    comments,
    postsWaiting: posts + comments,
    ideasWaiting,
    organisationsWaiting,
    members,
    newRequests,
    rsvps,
    subscribers,
  });
}

// ---------- Task checks ----------

export async function proofs(req, res) {
  const { status, ...page } = check(statusQuery(SUBMISSION_STATUSES), req.query);
  const { items, next } = await findPage(Submission, { status }, page, (query) =>
    query.populate('user', 'name area points'),
  );
  res.json({ items, next });
}

export async function proofPhoto(req, res) {
  const proof = await Submission.findById(check(objectId, req.params.id)).select('+photo');
  const cache = 'private, max-age=3600';
  if (!proof?.photo || !(await sendFile(res, proof.photo, { cache }))) throw notFound('This photo');
}

export async function checkProof(req, res) {
  const id = check(objectId, req.params.id);
  const { approve, reason } = check(decisionCheck, req.body);
  if (
    approve &&
    req.user &&
    !req.staff.isOwner &&
    (await Submission.exists({ _id: id, user: req.user._id }))
  ) {
    throw new HttpError(403, 'Someone else has to check your own proof.');
  }
  const result = await decide(id, { approve, reason, by: req.staff.name });
  if (!result) throw new HttpError(409, 'Someone has already checked this one.');

  const { proof, member } = result;
  await record(req, approve ? 'Approved proof' : 'Sent back proof', proof.taskTitle, reason);
  if (member) {
    sendMail({
      to: member.email,
      title: approve ? `You earned ${proof.points} points` : 'Your proof needs a change',
      lines: approve
        ? [`Hello ${member.name},`, `Your proof for "${proof.taskTitle}" is approved. Thank you!`]
        : [
            `Hello ${member.name},`,
            `We could not approve your proof for "${proof.taskTitle}".`,
            `Reason: ${reason}`,
          ],
      button: { label: 'Open my dashboard', url: pageLink('/dashboard') },
    });
  }
  res.json({ proof });
}

// ---------- Settings and history ----------

const settingsCheck = z.object({
  cityScore: z.union([z.null(), z.coerce.number().min(0).max(100)]),
  cityScoreNote: z.string().trim().max(500).default(''),
  firstLevel: z.string().trim().min(1).max(40),
  checkComments: z.boolean(),
  badges: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(40),
        level: z.string().trim().min(1).max(40),
        points: z.coerce.number().int().min(1),
      }),
    )
    .length(4),
});

export async function readSettings(_req, res) {
  res.json({ settings: await getSettings() });
}

export async function saveSettings(req, res) {
  const values = check(settingsCheck, req.body);
  values.badges.sort((a, b) => a.points - b.points);
  const settings = await Setting.findByIdAndUpdate('site', values, {
    upsert: true,
    returnDocument: 'after',
  });
  await record(req, 'Changed settings', 'City score, levels and groups');
  res.json({ settings });
}

export async function history(req, res) {
  res.json(await findPage(AuditEntry, {}, check(listQuery, req.query)));
}
