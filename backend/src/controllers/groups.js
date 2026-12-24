import { z } from 'zod';
import { PROBLEM_IDS } from '../config/constants.js';
import { check } from '../middleware/validate.js';
import { Comment } from '../models/Comment.js';
import { Post } from '../models/Post.js';
import { getSettings } from '../models/Setting.js';
import { User, publicName, publicOrganisation, toProfile } from '../models/User.js';
import { checkPdf, toWebp } from '../services/images.js';
import { adminButton, mailTeam } from '../services/mail.js';
import { removePost } from '../services/posts.js';
import { savePublicFile } from '../services/storage.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { findPage, listQuery, objectId } from '../utils/list.js';

const postCheck = z.object({
  text: z
    .string({ error: 'Please write something' })
    .trim()
    .min(5, 'Please write a little more')
    .max(2000),
  place: z.string().trim().max(200).default(''),
});
const commentCheck = z.object({
  text: z
    .string({ error: 'Please write something' })
    .trim()
    .min(2, 'Please write a little more')
    .max(1000),
});
const postQuery = listQuery.extend({ only: z.enum(['files']).optional() });

function groupOf(req) {
  if (!PROBLEM_IDS.includes(req.params.group)) throw notFound('This group');
  return req.params.group;
}

const isIn = (user, group) => user.groups.includes(group);
function insideOnly(user, group) {
  if (!isIn(user, group)) throw new HttpError(403, 'Please join this group first.');
}

// Checked ones for everyone, plus the member's own that still wait for a check.
const visibleTo = (user) =>
  user ? { $or: [{ status: 'approved' }, { user: user._id }] } : { status: 'approved' };

const withWriter = (query) =>
  query.populate('user', 'name area points blocked organisation organisationStatus');
const isShown = (item) => item.user && !item.user.blocked;
const toPublic = (item, me) => ({
  id: item.id,
  text: item.text,
  status: item.status,
  author: publicName(item.user.name),
  organisation: publicOrganisation(item.user),
  area: item.user.area,
  points: item.user.points,
  isMine: item.user.id === me?.id,
  createdAt: item.createdAt,
});

// { water: { members: 4, posts: 2 }, ... }
export async function list(_req, res) {
  const [members, posts] = await Promise.all([
    User.aggregate([
      { $match: { blocked: false } },
      { $unwind: '$groups' },
      { $group: { _id: '$groups', count: { $sum: 1 } } },
    ]),
    Post.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: '$group', count: { $sum: 1 } } },
    ]),
  ]);
  const countIn = (rows, id) => rows.find((row) => row._id === id)?.count || 0;
  res.json({
    groups: Object.fromEntries(
      PROBLEM_IDS.map((id) => [id, { members: countIn(members, id), posts: countIn(posts, id) }]),
    ),
  });
}

// ---------- Joining, and who is in ----------

const changeGroups = (operator) => async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { [operator]: { groups: groupOf(req) } },
    { returnDocument: 'after' },
  );
  res.json({ user: toProfile(user) });
};
export const join = changeGroups('$addToSet');
export const leave = changeGroups('$pull');

// Members see each other as "Asha V." with the area, unless someone chose not to be shown.
export async function members(req, res) {
  const group = groupOf(req);
  insideOnly(req.user, group);
  const filter = { groups: group, blocked: false, showOnLeaderboard: true };
  const { items, next } = await findPage(User, filter, check(listQuery, req.query));
  res.json({
    next,
    items: items.map((user) => ({
      id: user.id,
      name: publicName(user.name),
      organisation: publicOrganisation(user),
      area: user.area,
      points: user.points,
      isMe: user.id === req.user.id,
    })),
  });
}

// ---------- Posts ----------

export async function posts(req, res) {
  const group = groupOf(req);
  const { only, ...page } = check(postQuery, req.query);
  const filter = {
    group,
    ...visibleTo(req.user),
    ...(only && { 'file.url': { $exists: true } }),
  };
  const { items, next } = await findPage(Post, filter, page, withWriter);
  const counts = await Comment.aggregate([
    { $match: { post: { $in: items.map((post) => post._id) }, status: 'approved' } },
    { $group: { _id: '$post', count: { $sum: 1 } } },
  ]);
  res.json({
    next,
    items: items.filter(isShown).map((post) => ({
      ...toPublic(post, req.user),
      place: post.place,
      file: post.file?.url ? post.file : null,
      comments: counts.find((row) => row._id.equals(post._id))?.count || 0,
    })),
  });
}

// A photo is made small and clean; a PDF is kept as it is, with its name.
async function saveAttachment(file) {
  if (!file) return undefined;
  if (file.mimetype === 'application/pdf') {
    const url = await savePublicFile('pdf', checkPdf(file));
    // Browsers send file names in UTF-8, which multer reads as Latin-1.
    const name = Buffer.from(file.originalname, 'latin1').toString('utf8').slice(0, 120);
    return { url, name, kind: 'pdf' };
  }
  return { url: await savePublicFile('webp', await toWebp(file)), name: 'Photo', kind: 'photo' };
}

export async function write(req, res) {
  const group = groupOf(req);
  insideOnly(req.user, group);
  const values = check(postCheck, req.body);
  const file = await saveAttachment(req.file);
  const post = await Post.create({ ...values, file, group, user: req.user._id });
  mailTeam({
    title: 'Group post to check',
    lines: [`${req.user.name} wrote:`, post.text],
    button: adminButton('Check it', '/posts'),
  });
  res.status(201).json({ id: post.id, status: post.status });
}

export async function removeMine(req, res) {
  const post = await Post.findOne({ _id: check(objectId, req.params.id), user: req.user._id });
  if (!post) throw notFound('This post');
  await removePost(post);
  res.json({ ok: true });
}

// ---------- Comments ----------

async function openPost(req) {
  const post = await Post.findOne({ _id: check(objectId, req.params.id), status: 'approved' });
  if (!post) throw notFound('This post');
  return post;
}

export async function comments(req, res) {
  const post = await openPost(req);
  const items = await withWriter(
    Comment.find({ post: post._id, ...visibleTo(req.user) })
      .sort({ _id: 1 })
      .limit(200),
  );
  res.json({ items: items.filter(isShown).map((item) => toPublic(item, req.user)) });
}

export async function comment(req, res) {
  const post = await openPost(req);
  insideOnly(req.user, post.group);
  const { checkComments } = await getSettings();
  const item = await Comment.create({
    ...check(commentCheck, req.body),
    post: post._id,
    user: req.user._id,
    status: checkComments ? 'pending' : 'approved',
  });
  if (checkComments) {
    mailTeam({
      title: 'Comment to check',
      lines: [`${req.user.name} wrote:`, item.text],
      button: adminButton('Check it', '/posts'),
    });
  }
  res
    .status(201)
    .json({ item: toPublic({ ...item.toObject(), id: item.id, user: req.user }, req.user) });
}

export async function removeMyComment(req, res) {
  const found = await Comment.deleteOne({
    _id: check(objectId, req.params.id),
    user: req.user._id,
  });
  if (found.deletedCount === 0) throw notFound('This comment');
  res.json({ ok: true });
}
