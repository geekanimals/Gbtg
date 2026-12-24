import { existsSync, readFileSync } from 'node:fs';
import { resources } from '../content/resources.js';
import { check } from '../middleware/validate.js';
import { Setting } from '../models/Setting.js';

const folder = new URL('../../scripts/seed-data/', import.meta.url);

function readItems({ name, check: schema }) {
  const file = new URL(`${name}.json`, folder);
  if (!existsSync(file)) return [];
  return JSON.parse(readFileSync(file, 'utf8')).map((item) => {
    try {
      return check(schema, item);
    } catch (error) {
      throw new Error(`${name}/${item.slug}: ${JSON.stringify(error.fields)}`, { cause: error });
    }
  });
}

// The team cannot remove entries of a fixed list, so one that is missing came with an update.
async function addNewPages({ Model, name, label, fixed, single }) {
  if (!fixed || single) return [];
  const known = new Set(await Model.distinct('slug'));
  const items = readItems(resources[name]).filter((item) => !known.has(item.slug));
  await Model.insertMany(items);
  return items.length > 0 ? [`${label}: ${items.length}`] : [];
}

// Puts the website's first content into the database. Every list is filled only once, and never
// when it has entries, so what the team changes or removes stays that way.
export async function addFirstContent() {
  const setting = await Setting.findById('site').lean();
  const filled = new Set(setting?.filledLists);
  const added = [];
  for (const resource of Object.values(resources)) {
    if (filled.has(resource.name)) {
      added.push(...(await addNewPages(resource)));
      continue;
    }
    if (!(await resource.Model.exists({}))) {
      const items = readItems(resource);
      if (items.length > 0) {
        await resource.Model.insertMany(items);
        added.push(`${resource.label}: ${items.length}`);
      }
    }
    await Setting.updateOne(
      { _id: 'site' },
      { $addToSet: { filledLists: resource.name } },
      { upsert: true },
    );
  }
  return added;
}
