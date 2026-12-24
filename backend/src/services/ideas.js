import { resources } from '../content/resources.js';
import { Idea } from '../models/Idea.js';
import { Support } from '../models/Support.js';
import { freeSlug } from '../utils/slug.js';
import { removePublicFile } from './storage.js';

const articles = resources.articles.Model;

const toBlocks = (text) =>
  text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({ type: 'p', text: part }));

const shorten = (text, length) =>
  text.length > length ? `${text.slice(0, length).replace(/\s+\S*$/, '')}…` : text;

// A blog goes into City News, where the team can edit it like any other article. A blog that comes
// back after a change replaces its own article.
async function showArticle(idea, author) {
  const values = {
    title: idea.title,
    author,
    category: idea.problem,
    cover: idea.photo,
    excerpt: shorten(idea.text.replace(/\s+/g, ' '), 220),
    body: toBlocks(idea.text),
    published: true,
  };
  if (idea.article && (await articles.findByIdAndUpdate(idea.article, values))) return;
  const slug = await freeSlug(articles, idea.title);
  idea.article = (await articles.create({ ...values, slug, date: new Date() }))._id;
}

// Publish or send back. Returns null when someone else was faster.
export async function decideIdea(id, { approve, reason, by }) {
  const idea = await Idea.findOneAndUpdate(
    { _id: id, status: approve ? 'pending' : { $in: ['pending', 'approved'] } },
    {
      status: approve ? 'approved' : 'returned',
      reason: approve ? '' : reason,
      checkedBy: by,
      checkedAt: new Date(),
    },
    { returnDocument: 'after' },
  ).populate('user', 'name email');
  if (!idea) return null;
  if (idea.kind === 'blog') {
    if (approve) await showArticle(idea, idea.user?.name || 'A member');
    else if (idea.article) await articles.updateOne({ _id: idea.article }, { published: false });
    await idea.save();
  }
  return idea;
}

export async function removeIdea(idea) {
  await idea.deleteOne();
  await Promise.all([
    removePublicFile(idea.photo),
    Support.deleteMany({ idea: idea._id }),
    idea.article ? articles.deleteOne({ _id: idea.article }) : null,
  ]);
}
