import { z } from 'zod';
import { ROLES } from '../config/constants.js';
import { resources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { FormRequest, REQUEST_STATUSES } from '../models/FormRequest.js';
import { Rsvp } from '../models/Rsvp.js';
import { Subscriber } from '../models/Subscriber.js';
import { User, toProfile } from '../models/User.js';
import { record } from '../services/audit.js';
import { pageLink } from '../services/mail.js';
import { deleteMember } from '../services/members.js';
import { sendCsv } from '../utils/csv.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { findPage, listQuery, objectId, searchFilter } from '../utils/list.js';
import { FORM_TYPES } from '../validators/forms.js';

const idOf = (req) => check(objectId, req.params.id);

// ---------- Requests from the website's forms ----------

const requestQuery = listQuery.extend({
  status: z.enum(REQUEST_STATUSES).optional(),
  type: z.enum(FORM_TYPES.map((type) => type.value)).optional(),
});

const requestFilter = ({ status, type, search }) => ({
  ...(status && { status }),
  ...(type && { type }),
  ...searchFilter(search, ['name', 'email', 'phone', 'answers.value']),
});

export async function requests(req, res) {
  const query = check(requestQuery, req.query);
  const page = await findPage(FormRequest, requestFilter(query), query);
  res.json({ ...page, types: FORM_TYPES });
}

export async function requestsCsv(req, res) {
  const items = await FormRequest.find(requestFilter(check(requestQuery, req.query))).sort({
    _id: -1,
  });
  await record(req, 'Downloaded', `${items.length} requests`);
  sendCsv(
    res,
    'requests.csv',
    ['Date', 'Form', 'Status', 'Name', 'Email', 'Phone', 'Answers'],
    items.map((item) => [
      item.createdAt,
      item.title,
      item.status,
      item.name,
      item.email,
      item.phone,
      item.answers.map(({ label, value }) => `${label}: ${value}`).join('\n'),
    ]),
  );
}

export async function updateRequest(req, res) {
  const { status, note } = check(
    z.object({
      status: z.enum(REQUEST_STATUSES).optional(),
      note: z.string().trim().max(2000).optional(),
    }),
    req.body,
  );
  const item = await FormRequest.findById(idOf(req));
  if (!item) throw notFound('This request');
  if (status) item.status = status;
  if (note) item.notes.push({ text: note, by: req.staff.name, at: new Date() });
  await item.save();
  res.json({ item });
}

export async function removeRequest(req, res) {
  const item = await FormRequest.findByIdAndDelete(idOf(req));
  if (!item) throw notFound('This request');
  await record(req, 'Removed request', `${item.title}: ${item.name}`);
  res.json({ ok: true });
}

// ---------- Members ----------

const toRow = (user) => ({
  ...toProfile(user),
  blocked: user.blocked,
  lastLoginAt: user.lastLoginAt,
});

const memberQuery = listQuery.extend({
  organisation: z.enum(['pending', 'verified', 'returned']).optional(),
});

export async function members(req, res) {
  const { organisation, ...query } = check(memberQuery, req.query);
  const filter = {
    ...searchFilter(query.search, ['name', 'email', 'phone', 'area', 'organisation.name']),
    ...(organisation && { organisationStatus: organisation }),
  };
  const { items, next } = await findPage(User, filter, query);
  res.json({ items: items.map(toRow), next });
}

async function findMember(req) {
  const user = await User.findById(idOf(req));
  if (!user) throw notFound('This member');
  if (user.id === req.user?.id && !req.staff.isOwner) {
    throw new HttpError(403, 'You cannot change your own account here.');
  }
  return user;
}

export async function updateMember(req, res) {
  const values = check(
    z.strictObject({ role: z.enum(ROLES), blocked: z.boolean() }).partial(),
    req.body,
  );
  const user = await findMember(req);
  user.set(values);
  if (values.blocked) user.sessionVersion += 1; // logs them out everywhere
  await user.save();
  const change = [
    values.role && `role: ${values.role}`,
    'blocked' in values && (values.blocked ? 'blocked' : 'opened'),
  ];
  await record(req, 'Changed member', user.name, change.filter(Boolean).join(', '));
  res.json({ item: toRow(user) });
}

export async function removeMember(req, res) {
  const user = await findMember(req);
  await deleteMember(user);
  await record(req, 'Removed member', user.name);
  res.json({ ok: true });
}

// ---------- Event seats ----------

export async function rsvpCounts(_req, res) {
  const counts = await Rsvp.aggregate([{ $group: { _id: '$eventSlug', count: { $sum: 1 } } }]);
  res.json({ counts: Object.fromEntries(counts.map((row) => [row._id, row.count])) });
}

async function seatsOf(req) {
  const event = await resources.events.Model.findOne({ slug: String(req.params.slug) });
  if (!event) throw notFound('This event');
  return { event, items: await Rsvp.find({ eventSlug: event.slug }).sort({ _id: 1 }) };
}

export async function rsvps(req, res) {
  const { event, items } = await seatsOf(req);
  res.json({ event: { slug: event.slug, title: event.title, seats: event.seats }, items });
}

export async function rsvpsCsv(req, res) {
  const { event, items } = await seatsOf(req);
  await record(req, 'Downloaded', `Seats of ${event.title}`);
  sendCsv(
    res,
    `${event.slug}-seats.csv`,
    ['Name', 'Email', 'Phone', 'Organisation', 'Asked on'],
    items.map((item) => [item.name, item.email, item.phone, item.organisation, item.createdAt]),
  );
}

export async function removeRsvp(req, res) {
  const item = await Rsvp.findOneAndDelete({ _id: idOf(req), eventSlug: String(req.params.slug) });
  if (!item) throw notFound('This seat');
  await record(req, 'Removed seat', `${item.name}, ${item.eventSlug}`);
  res.json({ ok: true });
}

// ---------- Newsletter ----------

export async function subscribers(req, res) {
  const query = check(listQuery, req.query);
  res.json(await findPage(Subscriber, searchFilter(query.search, ['email']), query));
}

// Each line has its own unsubscribe link, to use in the newsletter tool.
export async function subscribersCsv(req, res) {
  const items = await Subscriber.find({ active: true }).select('+unsubscribeKey').sort({ _id: 1 });
  await record(req, 'Downloaded', `${items.length} newsletter emails`);
  sendCsv(
    res,
    'newsletter.csv',
    ['Email', 'Joined', 'Unsubscribe link'],
    items.map((item) => [
      item.email,
      item.createdAt,
      pageLink(`/unsubscribe?key=${item.unsubscribeKey}`),
    ]),
  );
}

export async function removeSubscriber(req, res) {
  const item = await Subscriber.findByIdAndDelete(idOf(req));
  if (!item) throw notFound('This subscriber');
  await record(req, 'Removed subscriber', item.email);
  res.json({ ok: true });
}
