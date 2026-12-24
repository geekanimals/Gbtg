import { z } from 'zod';
import { env } from '../config/env.js';
import { resources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { FormRequest } from '../models/FormRequest.js';
import { Rsvp } from '../models/Rsvp.js';
import { Subscriber } from '../models/Subscriber.js';
import { adminButton, mailTeam, pageLink, sendMail } from '../services/mail.js';
import { addReader, confirmReader } from '../services/newsletter.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { emailCheck } from '../validators/account.js';
import {
  formCheck,
  formRequestCheck,
  formTitle,
  rsvpCheck,
  toAnswers,
} from '../validators/forms.js';

// Emails are sent in the background: the visitor should not wait for the mail server,
// and the request is already safe in the database.

export async function sendForm(req, res) {
  const { type, values, website } = check(formRequestCheck, req.body);
  if (website) return res.status(201).json({ ok: true }); // a robot; it need not know

  const answers = check(formCheck(type), values);
  const title = formTitle(type);
  const list = toAnswers(type, answers);
  await FormRequest.create({
    type,
    title,
    name: answers.name,
    email: answers.email,
    phone: answers.phone,
    answers: list,
  });

  mailTeam({
    title: `New: ${title}`,
    replyTo: answers.email || undefined,
    lines: [list.map(({ label, value }) => `${label}: ${value}`).join('\n')],
    button: adminButton('Open in the admin panel', '/requests'),
  });
  if (answers.email) {
    sendMail({
      to: answers.email,
      title: 'We have your message',
      lines: [
        'Thank you for writing to Give Back To Gurugram.',
        'Our team will write back to you soon.',
      ],
    });
  }
  return res.status(201).json({ ok: true });
}

// The answer is the same whether or not the address was on the list.
export async function subscribe(req, res) {
  const { email } = check(emailCheck, req.body);
  await addReader(email);
  res.status(201).json({ ok: true, needsConfirm: env.hasMail });
}

const keyCheck = z.object({ key: z.string().min(10).max(100) });
const oldLink = () => new HttpError(404, 'This link does not work any more.');

export async function confirm(req, res) {
  if (!(await confirmReader(check(keyCheck, req.body).key))) throw oldLink();
  res.json({ ok: true });
}

// Mail programs send the key in the address, our page in the body.
export async function unsubscribe(req, res) {
  const { key } = check(keyCheck, { key: req.body?.key ?? req.query.key });
  const found = await Subscriber.updateOne(
    { unsubscribeKey: key },
    { active: false, waiting: false },
  );
  if (found.matchedCount === 0) throw oldLink();
  res.json({ ok: true });
}

async function openEvent(slug) {
  const event = await resources.events.Model.findOne({ slug: String(slug), published: true });
  if (!event) throw notFound('This event');
  return event;
}

export async function seats(req, res) {
  const event = await openEvent(req.params.slug);
  const taken = await Rsvp.countDocuments({ eventSlug: event.slug });
  res.json({
    isOver: event.endsAt < new Date(),
    seats: event.seats,
    left: event.seats ? Math.max(0, event.seats - taken) : null,
  });
}

export async function rsvp(req, res) {
  const event = await openEvent(req.params.slug);
  if (event.endsAt < new Date()) throw new HttpError(410, 'This event is over.');
  const values = check(rsvpCheck, req.body);

  let seat;
  try {
    seat = await Rsvp.create({ ...values, eventSlug: event.slug, user: req.user?._id });
  } catch (error) {
    if (error.code === 11000) {
      throw new HttpError(409, 'This email already has a seat at this event.');
    }
    throw error;
  }
  // Two people may ask for the last seat at once. The seats before this one decide who gets it.
  if (event.seats) {
    const before = await Rsvp.countDocuments({ eventSlug: event.slug }).where('_id').lt(seat._id);
    if (before >= event.seats) {
      await seat.deleteOne();
      throw new HttpError(409, 'Sorry, all seats are taken.');
    }
  }

  sendMail({
    to: values.email,
    title: `Your seat: ${event.title}`,
    lines: [
      `Your seat for "${event.title}" is saved.`,
      [event.dateLabel, event.timeLabel, event.place].filter(Boolean).join('\n'),
    ],
    button: { label: 'See the event', url: pageLink(`/events/${event.slug}`) },
  });
  res.status(201).json({ ok: true });
}
