const toSlug = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 80)
    .replace(/^-+|-+$/g, '');

// "Lake Walk!" becomes "lake-walk", or "lake-walk-2" when that address is taken.
export async function freeSlug(Model, title) {
  const base = toSlug(title) || 'item';
  let slug = base;
  for (let number = 2; await Model.exists({ slug }); number += 1) slug = `${base}-${number}`;
  return slug;
}
