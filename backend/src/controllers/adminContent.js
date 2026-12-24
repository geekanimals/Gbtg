import { describeResources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { Mailing } from '../models/Mailing.js';
import { Rsvp } from '../models/Rsvp.js';
import { record } from '../services/audit.js';
import { checkPdf, toWebp } from '../services/images.js';
import { savePublicFile } from '../services/storage.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { objectId, searchFilter } from '../utils/list.js';
import { freeSlug } from '../utils/slug.js';
import { resourceOf } from './content.js';

const sameSlug = (error) => {
  if (error.code !== 11000) return error;
  const message = 'Another entry already uses this address';
  return new HttpError(409, message, { slug: message });
};

export function describe(_req, res) {
  res.json({ resources: describeResources() });
}

export async function list(req, res) {
  const { Model, sort = { order: 1 }, titleField, fields } = resourceOf(req);
  const search = String(req.query.search || '').slice(0, 80);
  const shown = ['slug', 'published', 'updatedAt', titleField];
  if (fields.some((field) => field.name === 'problem')) shown.push('problem');
  const items = await Model.find(searchFilter(search, [titleField, 'slug']))
    .sort(sort)
    .select(shown);
  res.json({ items });
}

const nameOf = (resource, item) =>
  resource.single ? resource.label : `${resource.label}: ${item[resource.titleField]}`;

async function find(req) {
  const resource = resourceOf(req);
  const item = await resource.Model.findById(check(objectId, req.params.id));
  if (!item) throw notFound('This entry');
  return { resource, item };
}

export async function read(req, res) {
  const { item } = await find(req);
  res.json({ item });
}

export async function create(req, res) {
  const { Model, check: schema, titleField, fixed, label } = resourceOf(req);
  if (fixed) throw new HttpError(403, 'This list has a fixed number of entries.');
  const values = check(schema, req.body);
  values.slug ||= await freeSlug(Model, values[titleField]);
  let item;
  try {
    item = await Model.create(values);
  } catch (error) {
    throw sameSlug(error);
  }
  await record(req, 'Added', `${label}: ${item[titleField]}`);
  res.status(201).json({ item });
}

export async function update(req, res) {
  const { resource, item } = await find(req);
  const { slug, ...values } = check(resource.check, req.body);
  const oldSlug = item.slug;
  item.set(values);
  if (slug && !resource.fixed) item.slug = slug;
  try {
    await item.save();
  } catch (error) {
    throw sameSlug(error);
  }
  // Seats are kept under the event's address, so they move with it.
  if (resource.name === 'events' && item.slug !== oldSlug) {
    await Rsvp.updateMany({ eventSlug: oldSlug }, { eventSlug: item.slug });
  }
  await record(req, 'Changed', nameOf(resource, item));
  res.json({ item });
}

export async function remove(req, res) {
  const { resource, item } = await find(req);
  if (resource.fixed) throw new HttpError(403, 'This entry can be changed but not removed.');
  if (resource.name === 'events' && (await Rsvp.exists({ eventSlug: item.slug }))) {
    throw new HttpError(409, 'People have seats at this event. Hide it from the website instead.');
  }
  if (resource.name === 'newsletters') await Mailing.deleteOne({ issue: item._id });
  await item.deleteOne();
  await record(req, 'Removed', nameOf(resource, item));
  res.json({ ok: true });
}

// Photos become WebP; PDFs are kept as they are. The answer is the address to put in a field.
export async function upload(req, res) {
  if (!req.file) throw new HttpError(400, 'Please choose a file.');
  const isPdf = req.file.mimetype === 'application/pdf';
  const content = isPdf ? checkPdf(req.file) : await toWebp(req.file, 2000);
  res.status(201).json({ url: await savePublicFile(isPdf ? 'pdf' : 'webp', content) });
}
