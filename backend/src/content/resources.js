import mongoose from 'mongoose';
import { z } from 'zod';
import { MISSION_STEPS } from '../config/constants.js';
import { options as modelOptions } from '../models/toJson.js';
import {
  checksFor,
  f,
  icons,
  optionsFrom,
  problemField,
  problemOptions,
  schemaFor,
} from './fields.js';
import { pages } from './pages.js';

// Everything on the website that the team can edit: the lists below and the pages in pages.js.
// `titleField` is the name shown in lists, `sort` the order on the website, `section` the group in
// the admin panel. `fixed` lists cannot get new entries or lose any.

// The three parts of the monthly newsletter.
const newsRows = (name, label) =>
  f('rows', name, label, {
    max: 12,
    fields: [
      f('text', 'title', 'Heading', { required: true }),
      f('textarea', 'text', 'Text', { required: true, max: 1000 }),
      f('link', 'href', 'Link', { help: 'For example /news/... Leave empty for no link.' }),
    ],
  });

const lists = [
  {
    name: 'articles',
    label: 'News articles',
    titleField: 'title',
    sort: { date: -1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      f('text', 'author', 'Author', { required: true }),
      f('date', 'date', 'Date', { required: true }),
      f('select', 'category', 'Problem', {
        options: [{ value: 'general', label: 'General' }, ...problemOptions],
        required: true,
      }),
      f('image', 'cover', 'Cover photo', { required: true }),
      f('textarea', 'excerpt', 'Short summary', { required: true, max: 1500 }),
      f('blocks', 'body', 'Article', { required: true }),
    ],
  },
  {
    name: 'newsletters',
    label: 'Newsletter issues',
    titleField: 'title',
    sort: { date: -1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', {
        required: true,
        max: 120,
        help: 'Also the subject of the email. For example: Gurugram in January',
      }),
      f('date', 'date', 'Date', { required: true }),
      f('textarea', 'intro', 'Opening words', { required: true, max: 1200 }),
      f('image', 'image', 'Photo'),
      newsRows('happened', 'What happened this month'),
      newsRows('steppedUp', 'Who stepped up'),
      newsRows('changed', 'What changed'),
      f('text', 'sponsorName', 'Sponsor: name', {
        max: 120,
        help: 'A company that paid for this issue, for example from its CSR. It is shown as “Supported by”. Leave empty for none.',
      }),
      f('textarea', 'sponsorText', 'Sponsor: text', { max: 400 }),
      f('image', 'sponsorLogo', 'Sponsor: logo'),
      f('link', 'sponsorLink', 'Sponsor: website'),
    ],
  },
  {
    name: 'events',
    label: 'Events',
    titleField: 'title',
    sort: { endsAt: -1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      problemField(),
      f('text', 'dateLabel', 'Date as shown', {
        required: true,
        help: 'For example: 22 August 2027',
      }),
      f('text', 'timeLabel', 'Time as shown', { help: 'For example: 4:30 pm to 7:00 pm' }),
      f('datetime', 'endsAt', 'Ends at', {
        required: true,
        help: 'After this time the event moves to past events and RSVP closes.',
      }),
      f('text', 'place', 'Place', { required: true }),
      f('image', 'image', 'Poster or photo', { required: true }),
      f('textarea', 'summary', 'Short summary', { required: true, max: 400 }),
      f('blocks', 'body', 'Details', { required: true }),
      f('number', 'seats', 'Seats', { help: 'Leave empty for no limit.', min: 1, max: 100000 }),
    ],
  },
  {
    name: 'stories',
    label: 'Success stories',
    titleField: 'title',
    sort: { order: 1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      problemField(),
      f('text', 'partner', 'Partner', { required: true }),
      f('text', 'initiative', 'Initiative', { required: true }),
      f('image', 'image', 'Photo', { required: true }),
      f('boolean', 'isPoster', 'This is a poster (show it whole, not cropped)'),
      f('rows', 'points', 'What was done', {
        required: true,
        fields: [
          f('text', 'title', 'Heading', { required: true }),
          f('textarea', 'text', 'Text', { required: true }),
        ],
      }),
    ],
  },
  {
    name: 'organisations',
    label: 'City directory',
    titleField: 'name',
    sort: { name: 1, _id: 1 },
    fields: [
      f('text', 'name', 'Name', { required: true }),
      f('select', 'category', 'Kind', {
        required: true,
        options: [
          { value: 'government', label: 'Government' },
          { value: 'corporates', label: 'Corporates and banks' },
          { value: 'schools', label: 'Schools and colleges' },
          { value: 'ngos', label: 'NGOs' },
          { value: 'malls', label: 'Malls and leisure' },
          { value: 'real-estate', label: 'Real estate' },
          { value: 'media', label: 'Media and community' },
          { value: 'businesses', label: 'Local businesses' },
        ],
      }),
      f('image', 'logo', 'Logo', { required: true }),
      f('textarea', 'summary', 'Short summary', { required: true, max: 2500 }),
      f('blocks', 'body', 'Profile', { required: true }),
    ],
  },
  {
    name: 'businesses',
    label: 'Local businesses',
    titleField: 'name',
    sort: { promoted: -1, order: 1, name: 1 },
    fields: [
      f('text', 'name', 'Name', { required: true }),
      f('select', 'kind', 'Kind', {
        required: true,
        options: optionsFrom([
          'Food and drink',
          'Shop',
          'Health and fitness',
          'Learning',
          'Services',
          'Stay',
          'Other',
        ]),
      }),
      f('text', 'area', 'Sector or area', { required: true }),
      f('image', 'photo', 'Photo', { required: true }),
      f('textarea', 'summary', 'Short summary', { required: true, max: 600 }),
      f('text', 'offer', 'Offer for members', { help: 'For example: 10% off on weekdays.' }),
      problemField({ name: 'supports', label: 'Supports which problem', required: false }),
      f('text', 'address', 'Address'),
      f('text', 'hours', 'Open'),
      f('text', 'phone', 'Phone'),
      f('link', 'booking', 'Booking link'),
      f('link', 'menu', 'Menu or price list (link)'),
      f('link', 'website', 'Website'),
      f('list', 'events', 'Events there', {
        help: 'The last part of the event’s address, one per line. For example: lake-walk',
      }),
      f('boolean', 'promoted', 'Paid place at the top (shown as “Promoted”)'),
      f('blocks', 'body', 'More about it'),
      f('rows', 'pictures', 'More photos', {
        max: 12,
        fields: [
          f('image', 'image', 'Photo', { required: true }),
          f('text', 'title', 'What it shows', { required: true }),
        ],
      }),
    ],
  },
  {
    name: 'gurus',
    label: 'Gurus of Gurugram',
    titleField: 'name',
    sort: { order: 1, _id: 1 },
    fields: [
      f('text', 'name', 'Name', { required: true, help: 'Only people who agreed to be shown.' }),
      f('text', 'role', 'Known for', { required: true }),
      f('image', 'photo', 'Photo'),
      f('textarea', 'text', 'Story', { required: true, max: 1500 }),
    ],
  },
  {
    name: 'scams',
    label: 'Scam library',
    titleField: 'name',
    sort: { name: 1, _id: 1 },
    fields: [
      f('text', 'name', 'Name', { required: true }),
      f('select', 'group', 'Kind', {
        required: true,
        options: optionsFrom([
          'Apps and devices',
          'Bank and cards',
          'Calls and messages',
          'Identity',
          'Jobs and money',
          'Shopping',
        ]),
      }),
      f('textarea', 'text', 'What happens', { required: true }),
      f('image', 'image', 'Poster', { required: true }),
    ],
  },
  {
    name: 'tasks',
    label: 'Member tasks',
    titleField: 'title',
    sort: { order: 1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      problemField(),
      f('number', 'points', 'Points', { required: true, min: 1, max: 1000 }),
      f('select', 'icon', 'Icon', {
        required: true,
        options: optionsFrom(icons),
      }),
      f('textarea', 'text', 'What to do', { required: true }),
      f('list', 'rules', 'Rules', { help: 'One per line.' }),
      f('boolean', 'needsPhoto', 'A photo is needed as proof', { default: true }),
      f('boolean', 'repeatable', 'A member can do this more than once', { default: true }),
    ],
  },
  {
    name: 'ledger',
    label: 'Action Ledger',
    titleField: 'title',
    sort: { date: -1, _id: -1 },
    fields: [
      f('select', 'direction', 'Money', {
        required: true,
        options: [
          { value: 'in', label: 'Received' },
          { value: 'out', label: 'Used' },
        ],
      }),
      f('text', 'title', 'From whom, or what for', {
        required: true,
        help: 'Write a donor’s name only with their consent. Otherwise: “A resident of Sector 45”.',
      }),
      f('date', 'date', 'Date', { required: true }),
      f('number', 'amount', 'Amount (₹)', { required: true, min: 1 }),
      f('select', 'source', 'Kind of giver', {
        help: 'For money received.',
        options: optionsFrom([
          'Residents',
          'Government employees',
          'Media houses',
          'Corporates: CSR',
          'Corporates: ESG',
          'Corporates: EPR',
          'Corporates: marketing',
          'Others',
        ]),
      }),
      problemField({ required: false, help: 'Leave empty when it is for all of them.' }),
      f('textarea', 'note', 'Note', { max: 600 }),
      f('file', 'bill', 'Bill or receipt (PDF)', {
        help: 'Cover phone numbers, addresses and bank details before you upload it.',
      }),
    ],
  },
  {
    name: 'missions',
    section: 'City OS',
    label: 'Missions',
    titleField: 'title',
    fixed: true,
    sort: { order: 1 },
    fields: [
      f('text', 'title', 'Mission', { required: true }),
      f('select', 'step', 'Step it is on', { required: true, options: optionsFrom(MISSION_STEPS) }),
      f('select', 'tableStatus', 'Table', {
        required: true,
        options: optionsFrom(['Forming', 'Active', 'Paused', 'Finished']),
      }),
      f('textarea', 'note', 'Where this mission stands', { required: true, max: 800 }),
      f('boolean', 'isLead', 'Lead mission this year'),
      f('number', 'score', 'Score (0 to 100)', {
        max: 100,
        help: 'Leave empty until results are checked.',
      }),
      f('rows', 'members', 'Who is at the table', {
        help: 'Add only people and groups who agreed to be shown.',
        fields: [
          f('text', 'name', 'Name', { required: true }),
          f('text', 'gives', 'Gives'),
          f('text', 'asks', 'Asks for'),
        ],
      }),
      f('rows', 'plan', '90-day plan', {
        help: 'Leave empty to show the sample plan.',
        fields: [
          f('text', 'days', 'Days', { required: true, help: 'For example: Days 1–30' }),
          f('text', 'title', 'Title', { required: true }),
          f('list', 'items', 'Steps', { required: true, help: 'One per line.' }),
        ],
      }),
    ],
  },
  {
    name: 'projects',
    section: 'City OS',
    label: 'Projects',
    titleField: 'title',
    sort: { order: 1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      problemField(),
      f('textarea', 'summary', 'Short summary', { required: true, max: 600 }),
      f('image', 'image', 'Photo', { required: true }),
      f('select', 'status', 'Status', {
        required: true,
        options: optionsFrom([
          'Proposal ready',
          'Looking for partners',
          'Funded',
          'In progress',
          'Finished',
        ]),
      }),
      f('link', 'proposal', 'Proposal (PDF link)'),
      f('rows', 'goals', 'Goals', {
        fields: [
          f('text', 'value', 'Target', { required: true, max: 40 }),
          f('text', 'label', 'What it means', { required: true, max: 200 }),
        ],
      }),
      f('rows', 'parts', 'What the money and time go into', {
        fields: [
          f('text', 'title', 'Heading', { required: true }),
          f('textarea', 'text', 'Text', { required: true }),
        ],
      }),
      f('number', 'budget', 'Budget (₹)'),
      f('number', 'raised', 'Money raised (₹)'),
      f('rows', 'spending', 'Money used', {
        fields: [
          f('date', 'date', 'Date', { required: true }),
          f('text', 'what', 'What for', { required: true }),
          f('number', 'amount', 'Amount (₹)', { required: true }),
          f('file', 'bill', 'Bill (PDF)'),
        ],
      }),
      f('rows', 'updates', 'Updates', {
        fields: [
          f('date', 'date', 'Date', { required: true }),
          f('textarea', 'text', 'What happened', { required: true }),
          f('image', 'image', 'Photo'),
        ],
      }),
    ],
  },
  {
    name: 'council',
    section: 'City OS',
    label: 'Council members',
    titleField: 'name',
    sort: { order: 1, _id: 1 },
    fields: [
      f('text', 'name', 'Name', { required: true }),
      f('text', 'capacity', 'Capacity', { required: true, help: 'For example: Community' }),
      f('textarea', 'interests', 'Declared interests', { max: 600 }),
      f('image', 'photo', 'Photo'),
    ],
  },
  {
    name: 'meetings',
    section: 'City OS',
    label: 'Meetings',
    titleField: 'title',
    sort: { date: -1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      f('select', 'group', 'Who meets', {
        required: true,
        options: [{ value: 'council', label: 'Council' }, ...problemOptions],
      }),
      f('datetime', 'date', 'Date and time', { required: true }),
      f('text', 'place', 'Place'),
      f('list', 'agenda', 'Agenda', { help: 'One per line.' }),
      f('list', 'decisions', 'Decisions', { help: 'One per line, after the meeting.' }),
    ],
  },
  {
    name: 'reports',
    section: 'City OS',
    label: 'Impact reports',
    titleField: 'title',
    sort: { date: -1, _id: 1 },
    fields: [
      f('text', 'title', 'Title', { required: true }),
      problemField(),
      f('date', 'date', 'Date', { required: true }),
      f('textarea', 'summary', 'What changed', { required: true }),
      f('file', 'file', 'Report (PDF)'),
    ],
  },
];

const shared = [
  f('text', 'slug', 'Address on the website', {
    help: 'Small letters, numbers and dashes. Leave empty and it is made from the title.',
  }),
  f('number', 'order', 'Order', { help: 'Smaller numbers come first.', max: 10000 }),
  f('boolean', 'published', 'Show on the website', { default: true }),
];

const slugCheck = z
  .string()
  .trim()
  .max(120)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use small letters, numbers and dashes only');

// A single page is always shown and has no address or order of its own.
function build(given) {
  const definition = given.single ? { ...given, fixed: true, titleField: 'slug' } : given;
  const fields = given.single ? given.fields : [...given.fields, ...shared];
  const schema = new mongoose.Schema(
    {
      published: { type: Boolean, default: true },
      ...schemaFor(fields),
      slug: { type: String, required: true, unique: true },
      oldPath: String,
    },
    { ...modelOptions, collection: `content_${definition.name.replaceAll('-', '_')}` },
  );
  const check = z.strictObject({
    ...checksFor(fields),
    slug: z.union([z.literal('').transform(() => undefined), slugCheck]).optional(),
  });
  return {
    ...definition,
    fields,
    check,
    Model: mongoose.model(`Content_${definition.name}`, schema),
  };
}

export const resources = Object.fromEntries(
  [...pages, ...lists].map((definition) => [definition.name, build(definition)]),
);

// What the admin panel needs to draw the forms.
export const describeResources = () =>
  Object.values(resources).map(
    ({ name, label, section = 'Website content', titleField, fixed, single, fields }) => ({
      name,
      label,
      section,
      single: Boolean(single),
      titleField,
      fixed: Boolean(fixed),
      fields,
    }),
  );
