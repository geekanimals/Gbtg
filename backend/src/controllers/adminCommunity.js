import { z } from 'zod';
import { check } from '../middleware/validate.js';
import { Comment } from '../models/Comment.js';
import { IDEA_STATUSES, Idea } from '../models/Idea.js';
import { POST_STATUSES, Post } from '../models/Post.js';
import { User } from '../models/User.js';
import { record } from '../services/audit.js';
import { decideIdea } from '../services/ideas.js';
import { pageLink, sendMail } from '../services/mail.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { findPage, objectId } from '../utils/list.js';
import { decisionCheck, statusQuery } from '../validators/admin.js';

const idOf = (req) => check(objectId, req.params.id);
const showCheck = z.object({ approve: z.boolean() });
const writer = ['user', 'name area organisation organisationStatus'];

const decision = (req, approve) => ({
  status: approve ? 'approved' : 'rejected',
  checkedBy: req.staff.name,
  checkedAt: new Date(),
});

// ---------- Group posts and the comments under them ----------

export async function posts(req, res) {
  const { status, ...page } = check(statusQuery(POST_STATUSES), req.query);
  res.json(await findPage(Post, { status }, page, (query) => query.populate(...writer)));
}

export async function checkPost(req, res) {
  const { approve } = check(showCheck, req.body);
  const post = await Post.findByIdAndUpdate(idOf(req), decision(req, approve), {
    returnDocument: 'after',
  });
  if (!post) throw notFound('This post');
  await record(req, approve ? 'Approved post' : 'Rejected post', post.text.slice(0, 80));
  res.json({ post });
}

export async function comments(req, res) {
  const { status, ...page } = check(statusQuery(POST_STATUSES), req.query);
  res.json(
    await findPage(Comment, { status }, page, (query) =>
      query.populate(...writer).populate('post', 'text group'),
    ),
  );
}

export async function checkComment(req, res) {
  const { approve } = check(showCheck, req.body);
  const comment = await Comment.findByIdAndUpdate(idOf(req), decision(req, approve), {
    returnDocument: 'after',
  });
  if (!comment) throw notFound('This comment');
  await record(req, approve ? 'Approved comment' : 'Rejected comment', comment.text.slice(0, 80));
  res.json({ comment });
}

// ---------- Campaigns, solutions and blogs from members ----------

export async function ideas(req, res) {
  const { status, ...page } = check(statusQuery(IDEA_STATUSES), req.query);
  res.json(await findPage(Idea, { status }, page, (query) => query.populate(...writer)));
}

export async function checkIdea(req, res) {
  const { approve, reason } = check(decisionCheck, req.body);
  const idea = await decideIdea(idOf(req), { approve, reason, by: req.staff.name });
  if (!idea) throw new HttpError(409, 'Someone has already checked this one.');
  await record(
    req,
    approve ? `Published ${idea.kind}` : `Sent back ${idea.kind}`,
    idea.title,
    reason,
  );
  if (idea.user) {
    sendMail({
      to: idea.user.email,
      title: approve ? `Your ${idea.kind} is online` : `Your ${idea.kind} needs a change`,
      lines: approve
        ? [`Hello ${idea.user.name},`, `"${idea.title}" is on the website now. Thank you!`]
        : [
            `Hello ${idea.user.name},`,
            `We could not publish "${idea.title}" yet.`,
            `Reason: ${reason}`,
            'You can change it and send it again.',
          ],
      button: { label: 'See my ideas', url: pageLink('/my-ideas') },
    });
  }
  res.json({ item: idea });
}

// ---------- Is this member really from that organisation? ----------

export async function checkOrganisation(req, res) {
  const { approve, reason } = check(decisionCheck, req.body);
  const user = await User.findOneAndUpdate(
    { _id: idOf(req), organisationStatus: approve ? 'pending' : { $in: ['pending', 'verified'] } },
    { organisationStatus: approve ? 'verified' : 'returned', organisationReason: reason },
    { returnDocument: 'after' },
  );
  if (!user) throw new HttpError(409, 'Someone has already checked this one.');
  const { name } = user.organisation;
  await record(req, approve ? 'Verified organisation' : 'Sent back organisation', name, reason);
  sendMail({
    to: user.email,
    title: approve ? `${name} is verified` : `Please check the details of ${name}`,
    lines: approve
      ? [`Hello ${user.name},`, `Your posts and ideas now show the name ${name}.`]
      : [`Hello ${user.name},`, `We could not verify ${name} yet.`, `Reason: ${reason}`],
    button: { label: 'Open my organisation', url: pageLink('/organisation') },
  });
  res.json({ ok: true });
}
