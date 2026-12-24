import mongoose from 'mongoose';
import { z } from 'zod';
import { ICONS, PROBLEMS } from '../config/constants.js';

// One description of a field gives three things: the check of incoming data (zod), the way it
// is stored (mongoose) and the input in the admin panel. Add a field in content/resources.js
// and all three follow.

const text = (max) => z.string().trim().max(max);
// A path on the website, an uploaded file or a full web address. Never javascript: and the like.
const link = z
  .string()
  .trim()
  .max(600)
  .regex(
    /^(\/(?!\/)|#|https?:\/\/)[^\s"'<>]*$/,
    'Use a full address (https://...) or a path (/...)',
  );
const webAddress = z.url({ protocol: /^https?$/, error: 'Use full addresses (https://...)' });

// Pictures are resized by the website, which only does that for its own files.
const ownPath = z
  .string()
  .trim()
  .max(600)
  .regex(/^\/(?!\/)[^\s"'<>?]*$/, 'Upload a photo, or use a path like /images/...');

const block = z.union([
  z.object({ type: z.enum(['h', 'p']), text: text(5000).min(1) }),
  z.object({ type: z.enum(['li', 'ol']), items: z.array(text(2000).min(1)).min(1).max(100) }),
]);

const kinds = {
  text: { check: (f) => text(f.max || 300), store: String, empty: '' },
  textarea: { check: (f) => text(f.max || 3000), store: String, empty: '' },
  email: { check: () => z.email('Please check the email address'), store: String, empty: '' },
  link: { check: () => link, store: String, empty: '' },
  image: { check: () => ownPath, store: String, empty: '' },
  file: { check: () => link, store: String, empty: '' },
  number: {
    check: (f) =>
      z.coerce
        .number()
        .min(f.min ?? 0)
        .max(f.max ?? 1e12),
    store: Number,
    empty: null,
  },
  boolean: { check: () => z.boolean(), store: Boolean, empty: false },
  date: { check: () => z.coerce.date(), store: Date, empty: null },
  datetime: { check: () => z.coerce.date(), store: Date, empty: null },
  select: {
    check: (f) => z.enum(f.options.map((option) => option.value)),
    store: String,
    empty: '',
  },
  list: {
    // items: 'link' for web addresses, long: true for paragraphs
    check: (f) =>
      z.array(f.items === 'link' ? webAddress : text(f.long ? 3000 : 500).min(1)).max(f.max || 50),
    store: [String],
    empty: () => [],
  },
  blocks: {
    check: () => z.array(block).max(400),
    store: [mongoose.Schema.Types.Mixed],
    empty: () => [],
  },
  rows: {
    check: (f) => z.array(z.strictObject(checksFor(f.fields))).max(f.max || 200),
    store: [mongoose.Schema.Types.Mixed],
    empty: () => [],
  },
};

const emptyOf = (field) => {
  const { empty } = kinds[field.type];
  return typeof empty === 'function' ? empty() : empty;
};

const isBlank = (value) =>
  value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length);

function checkOf(field) {
  const check = kinds[field.type].check(field);
  return z.any().transform((value, context) => {
    if (isBlank(value)) {
      if (!field.required) return emptyOf(field);
      context.addIssue({ code: 'custom', message: `${field.label} is needed` });
      return z.NEVER;
    }
    const result = check.safeParse(value);
    if (result.success) return result.data;
    result.error.issues.forEach((issue) =>
      context.addIssue({
        code: 'custom',
        message: `${field.label}: ${issue.message}`,
        path: issue.path,
      }),
    );
    return z.NEVER;
  });
}

export const checksFor = (fields) =>
  Object.fromEntries(
    fields.map((field) => [
      field.name,
      field.required ? checkOf(field) : checkOf(field).optional(),
    ]),
  );

export function schemaFor(fields) {
  return Object.fromEntries(
    fields.map((field) => [
      field.name,
      {
        type: kinds[field.type].store,
        default: field.default ?? kinds[field.type].empty,
      },
    ]),
  );
}

export const problemOptions = Object.entries(PROBLEMS).map(([value, label]) => ({ value, label }));
export const icons = ICONS;
export const colours = [
  { value: 'var(--deep)', label: 'Dark green' },
  { value: 'var(--green-strong)', label: 'Green' },
  { value: 'var(--clean)', label: 'Olive' },
  { value: 'var(--air)', label: 'Teal' },
  { value: 'var(--water)', label: 'Blue' },
  { value: 'var(--cyber)', label: 'Dark blue' },
  { value: 'var(--education)', label: 'Purple' },
  { value: 'var(--women)', label: 'Pink' },
  { value: 'var(--hunger)', label: 'Red' },
  { value: 'var(--united)', label: 'Orange' },
  { value: 'var(--roads)', label: 'Grey' },
];

// Shorthand for describing a field: f('text', 'title', 'Title', { required: true })
export const f = (type, name, label, more = {}) => ({ type, name, label, ...more });
export const problemField = (more = {}) =>
  f('select', 'problem', 'Problem', { options: problemOptions, required: true, ...more });
export const optionsFrom = (values) => values.map((value) => ({ value, label: value }));
