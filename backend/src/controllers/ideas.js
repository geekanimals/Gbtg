import { z } from 'zod';
import { PROBLEM_IDS } from '../config/constants.js';
import { check } from '../middleware/validate.js';
import { IDEA_KINDS, Idea } from '../models/Idea.js';
import { Support } from '../models/Support.js';
import { publicName, publicOrganisation } from '../models/User.js';
import { removeIdea } from '../services/ideas.js';
import { toWebp } from '../services/images.js';
import { adminButton, mailTeam } from '../services/mail.js';
import { removePublicFile, savePublicFile } from '../services/storage.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { findPage, listQuery, objectId } from '../utils/list.js';
import { freeSlug } from '../utils/slug.js';

const MOST_WAITING = 5;

const ideaCheck = z.object({
  kind: z.enum(IDEA_KINDS, { error: 'Please choose what it is' }),
  title: z.string({ error: 'Please add a title' }).trim().min(5, 'The title is too short').max(120),
  problem: z.enum(PROBLEM_IDS, { error: 'Please choose a problem' }),
  text: z
    .string({ error: 'Please write the text' })
    .trim()
    .min(40, 'Please write a little more')
    .max(12_000),
  place: z.string().trim().max(200).default(''),
  help: z.string().trim().max(500).default(''),
});

// ---------- For everyone ----------

const toPublic = (idea, supporters) => ({
  id: idea.id,
  slug: idea.slug,
  kind: idea.kind,
  title: idea.title,
  problem: idea.problem,
  text: idea.text,
  place: idea.place,
  help: idea.help,
  photo: idea.photo,
  author: publicName(idea.user.name),
  organisation: publicOrganisation(idea.user),
  supporters,
  date: idea.checkedAt,
});

const shown = { status: 'approved', kind: { $ne: 'blog' } }; // blogs are in City News
const author = ['user', 'name blocked organisation organisationStatus'];

export async function list(_req, res) {
  const ideas = await Idea.find(shown)
    .sort({ checkedAt: -1 })
    .limit(200)
    .populate(...author);
  const counts = await Support.aggregate([
    { $match: { idea: { $in: ideas.map((idea) => idea._id) } } },
    { $group: { _id: '$idea', count: { $sum: 1 } } },
  ]);
  const countOf = (idea) => counts.find((row) => row._id.equals(idea._id))?.count || 0;
  res.json({
    items: ideas
      .filter((idea) => idea.user && !idea.user.blocked)
      .map((idea) => toPublic(idea, countOf(idea))),
  });
}

async function findShown(req) {
  const idea = await Idea.findOne({ ...shown, _id: check(objectId, req.params.id) });
  if (!idea) throw notFound('This idea');
  return idea;
}

async function answerSupport(req, res, idea) {
  const [supporters, mine] = await Promise.all([
    Support.countDocuments({ idea: idea._id }),
    req.user ? Support.exists({ idea: idea._id, user: req.user._id }) : null,
  ]);
  res.json({ supporters, isSupported: Boolean(mine) });
}

export async function readSupport(req, res) {
  await answerSupport(req, res, await findShown(req));
}

export async function support(req, res) {
  const idea = await findShown(req);
  const pair = { idea: idea._id, user: req.user._id };
  await Support.updateOne(pair, pair, { upsert: true });
  await answerSupport(req, res, idea);
}

export async function endSupport(req, res) {
  const idea = await findShown(req);
  await Support.deleteOne({ idea: idea._id, user: req.user._id });
  await answerSupport(req, res, idea);
}

// ---------- The member's own ----------

export async function mine(req, res) {
  res.json(await findPage(Idea, { user: req.user._id }, check(listQuery, req.query)));
}

const tellTeam = (req, idea) =>
  mailTeam({
    title: `New ${idea.kind} to check: ${idea.title}`,
    lines: [`${req.user.name} wrote:`, idea.text.slice(0, 600)],
    button: adminButton('Check it', '/ideas'),
  });

const savePhoto = async (file) => (file ? savePublicFile('webp', await toWebp(file)) : '');

export async function create(req, res) {
  const values = check(ideaCheck, req.body);
  if (values.kind === 'blog' && !req.file) throw new HttpError(400, 'Please add a photo.');
  const waiting = await Idea.countDocuments({ user: req.user._id, status: 'pending' });
  if (waiting >= MOST_WAITING) {
    throw new HttpError(409, 'Five of yours are being checked. Please wait for our answer first.');
  }
  const photo = await savePhoto(req.file);
  const idea = await Idea.create({
    ...values,
    photo,
    slug: await freeSlug(Idea, values.title),
    user: req.user._id,
  });
  tellTeam(req, idea);
  res.status(201).json({ item: idea });
}

async function findMine(req) {
  const idea = await Idea.findOne({ _id: check(objectId, req.params.id), user: req.user._id });
  if (!idea) throw notFound('This entry');
  return idea;
}

// Until it is online the member can change it. Then it waits for a check again.
export async function update(req, res) {
  const { kind: _kind, ...values } = check(ideaCheck, req.body);
  const idea = await findMine(req);
  if (idea.status === 'approved') {
    throw new HttpError(409, 'This is online already. Please write to us to change it.');
  }
  const photo = await savePhoto(req.file);
  // Not saved when the team decided in the meantime.
  const saved = await Idea.findOneAndUpdate(
    { _id: idea._id, status: { $ne: 'approved' } },
    { ...values, status: 'pending', reason: '', ...(photo && { photo }) },
    { returnDocument: 'after' },
  );
  if (!saved) {
    await removePublicFile(photo);
    throw new HttpError(409, 'Our team has just published this.');
  }
  if (photo) await removePublicFile(idea.photo);
  if (idea.status === 'returned') tellTeam(req, saved);
  res.json({ item: saved });
}

export async function remove(req, res) {
  await removeIdea(await findMine(req));
  res.json({ ok: true });
}
