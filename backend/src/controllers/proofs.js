import { z } from 'zod';
import { resources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { Submission } from '../models/Submission.js';
import { toWebp } from '../services/images.js';
import { adminButton, mailTeam } from '../services/mail.js';
import { removeFile, saveFile, sendFile } from '../services/storage.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { findPage, listQuery, objectId } from '../utils/list.js';

const DAY = 86_400_000;

const proofCheck = z.object({
  task: z.string({ error: 'Please choose a task' }).trim().min(1).max(120),
  place: z.string({ error: 'Please add the place' }).trim().min(3, 'Please add the place').max(200),
  date: z.coerce
    .date({ error: 'Please add the date' })
    // One day of room, because the date is chosen in the member's own time zone.
    .refine((date) => date.getTime() < Date.now() + DAY, 'The date cannot be in the future')
    .refine((date) => date.getTime() > Date.now() - 60 * DAY, 'This is more than 60 days ago'),
  note: z.string().trim().max(1000).default(''),
});

export async function send(req, res) {
  const values = check(proofCheck, req.body);
  const task = await resources.tasks.Model.findOne({ slug: values.task, published: true });
  if (!task) throw notFound('This task');
  if (!task.repeatable) {
    const done = await Submission.exists({
      user: req.user._id,
      taskSlug: task.slug,
      status: 'approved',
    });
    if (done)
      throw new HttpError(409, 'You have already done this task. Please choose another one.');
  }
  if (!req.file && task.needsPhoto) throw new HttpError(400, 'Please add a photo.');

  const photo = req.file ? await saveFile('proof', 'webp', await toWebp(req.file)) : '';
  let proof;
  try {
    proof = await Submission.create({
      user: req.user._id,
      taskSlug: task.slug,
      taskTitle: task.title,
      problem: task.problem,
      points: task.points,
      place: values.place,
      doneOn: values.date,
      note: values.note,
      photo,
      hasPhoto: Boolean(photo),
    });
  } catch (error) {
    await removeFile(photo);
    if (error.code === 11000) {
      throw new HttpError(409, 'Your last proof for this task is still being checked.');
    }
    throw error;
  }

  mailTeam({
    title: `Proof to check: ${task.title}`,
    lines: [`${req.user.name} posted proof from ${values.place}.`],
    button: adminButton('Check it', '/task-checks'),
  });
  const { photo: _photo, ...answer } = proof.toJSON();
  res.status(201).json({ proof: answer });
}

export async function mine(req, res) {
  const { items, next } = await findPage(
    Submission,
    { user: req.user._id },
    check(listQuery, req.query),
  );
  res.json({ items, next });
}

export async function myPhoto(req, res) {
  const proof = await Submission.findOne({
    _id: check(objectId, req.params.id),
    user: req.user._id,
  }).select('+photo');
  const cache = 'private, max-age=3600';
  if (!proof?.photo || !(await sendFile(res, proof.photo, { cache }))) throw notFound('This photo');
}
