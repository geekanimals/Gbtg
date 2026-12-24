import { z } from 'zod';

export const objectId = z.string().regex(/^[a-f0-9]{24}$/, 'Not a valid id');

export const listQuery = z.object({
  before: objectId.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(80).optional(),
});

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Search in several fields at once, ignoring upper and lower case.
export function searchFilter(search, fields) {
  if (!search) return {};
  const pattern = new RegExp(escapeRegExp(search), 'i');
  return { $or: fields.map((field) => ({ [field]: pattern })) };
}

// Newest first, one page at a time. `next` is the value for ?before= of the next page.
export async function findPage(model, filter, { before, limit }, change = (query) => query) {
  const conditions = before ? { $and: [filter, { _id: { $lt: before } }] } : filter;
  const found = await change(
    model
      .find(conditions)
      .sort({ _id: -1 })
      .limit(limit + 1),
  );
  const items = found.slice(0, limit);
  return { items, next: found.length > limit ? items.at(-1).id : null };
}
