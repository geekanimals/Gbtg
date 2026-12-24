import { resources } from '../content/resources.js';
import { sendFile } from '../services/storage.js';
import { notFound } from '../utils/httpError.js';

export function resourceOf(req) {
  const { resource } = req.params;
  if (!Object.hasOwn(resources, resource)) throw notFound('This list');
  return resources[resource];
}

const clean = (doc) => {
  const { id: _id, createdAt: _createdAt, published: _published, ...item } = doc.toJSON();
  return item;
};

export async function list(req, res) {
  const { Model, sort = { order: 1 } } = resourceOf(req);
  const items = await Model.find({ published: true }).sort(sort).collation({ locale: 'en' }); // a to z, whether written in capitals or not;
  res.json({ items: items.map(clean) });
}

export async function one(req, res) {
  const { Model } = resourceOf(req);
  const item = await Model.findOne({ slug: req.params.slug, published: true });
  if (!item) throw notFound();
  res.json({ item: clean(item) });
}

// Pictures and PDFs of the website. Members' proof photos are never served here.
export async function file(req, res) {
  const cache = 'public, max-age=31536000, immutable';
  if (!(await sendFile(res, `public/${req.params.name}`, { cache }))) throw notFound('This file');
}
