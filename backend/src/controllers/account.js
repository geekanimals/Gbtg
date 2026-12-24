import bcrypt from 'bcryptjs';
import { resources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { PointEntry } from '../models/PointEntry.js';
import { Rsvp } from '../models/Rsvp.js';
import { Submission } from '../models/Submission.js';
import { User, toProfile } from '../models/User.js';
import { adminButton, mailTeam } from '../services/mail.js';
import { deleteMember } from '../services/members.js';
import { rankOf } from '../services/points.js';
import { MEMBER_COOKIE, endSession, startMemberSession } from '../services/session.js';
import { HttpError, notFound } from '../utils/httpError.js';
import {
  deleteAccountCheck,
  organisationCheck,
  passwordChangeCheck,
  profileCheck,
} from '../validators/account.js';
import { objectId } from '../utils/list.js';
import { hashPassword } from './auth.js';

export async function overview(req, res) {
  const user = req.user;
  const [tasksDone, waiting, rank, entries] = await Promise.all([
    Submission.countDocuments({ user: user._id, status: 'approved' }),
    Submission.countDocuments({ user: user._id, status: 'pending' }),
    rankOf(user),
    PointEntry.find({ user: user._id }).sort({ _id: -1 }).limit(10),
  ]);
  res.json({
    points: user.points,
    tasksDone,
    waiting,
    rank,
    entries: entries.map(({ id, points, reason, createdAt }) => ({
      id,
      points,
      reason,
      createdAt,
    })),
  });
}

export async function update(req, res) {
  const values = check(profileCheck, req.body);
  // The team verified an organisation of one kind; for another kind it checks again.
  if (values.from && values.from !== req.user.from && req.user.organisationStatus === 'verified') {
    req.user.organisationStatus = 'pending';
  }
  req.user.set(values);
  await req.user.save();
  res.json({ user: toProfile(req.user) });
}

// Someone who only uses Google has no password to ask for.
async function checkPassword(user, password) {
  if (!user.hasPassword) return;
  if (!password) throw new HttpError(400, 'Please add your current password.');
  const { passwordHash } = await User.findById(user._id).select('+passwordHash');
  if (!(await bcrypt.compare(password, passwordHash))) {
    throw new HttpError(400, 'Your current password is not right.');
  }
}

export async function changePassword(req, res) {
  const { current, password } = check(passwordChangeCheck, req.body);
  await checkPassword(req.user, current);
  // Every other phone and computer is logged out; this one gets a new session.
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { passwordHash: await hashPassword(password), hasPassword: true, $inc: { sessionVersion: 1 } },
    { returnDocument: 'after' },
  );
  startMemberSession(res, user);
  res.json({ ok: true });
}

// Who the member speaks for. The name is shown to others after the team has checked it.
export async function saveOrganisation(req, res) {
  req.user.set({
    organisation: check(organisationCheck, req.body),
    organisationStatus: 'pending',
    organisationReason: '',
  });
  await req.user.save();
  mailTeam({
    title: `Organisation to verify: ${req.user.organisation.name}`,
    lines: [`${req.user.name} (${req.user.email}) says they are from this organisation.`],
    button: adminButton('Check it', '/members'),
  });
  res.json({ user: toProfile(req.user) });
}

export async function removeOrganisation(req, res) {
  req.user.set({ organisation: undefined, organisationStatus: 'none', organisationReason: '' });
  await req.user.save();
  res.json({ user: toProfile(req.user) });
}

// ---------- Events with a seat ----------

// Seats taken while logged in, and with this email once it is confirmed to be theirs.
const mySeats = (user) => ({
  $or: [{ user: user._id }, ...(user.emailVerified ? [{ email: user.email }] : [])],
});

export async function events(req, res) {
  const seats = await Rsvp.find(mySeats(req.user)).sort({ _id: -1 }).limit(100);
  const items = await resources.events.Model.find({
    slug: { $in: seats.map((seat) => seat.eventSlug) },
    published: true,
  }).sort({ endsAt: 1 });
  res.json({
    items: items.map(({ slug, title, dateLabel, timeLabel, place, endsAt }) => ({
      id: seats.find((seat) => seat.eventSlug === slug).id,
      slug,
      title,
      dateLabel,
      timeLabel,
      place,
      isOver: endsAt < new Date(),
    })),
  });
}

export async function giveBackSeat(req, res) {
  const seat = await Rsvp.findOneAndDelete({
    _id: check(objectId, req.params.id),
    ...mySeats(req.user),
  });
  if (!seat) throw notFound('This seat');
  res.json({ ok: true });
}

export async function remove(req, res) {
  const { password, email } = check(deleteAccountCheck, req.body);
  if (!req.user.hasPassword && email !== req.user.email) {
    throw new HttpError(400, 'Please type the email address of this account.');
  }
  await checkPassword(req.user, password);
  await deleteMember(req.user);
  endSession(res, MEMBER_COOKIE);
  res.json({ ok: true });
}
