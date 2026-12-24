import { icons, colours, f, optionsFrom, problemField, problemOptions } from './fields.js';

// The website's own pages. `single` lists have exactly one entry; `fixed` lists keep the entries
// they have. The first texts come from scripts/seed-data.

const title = (more) => f('text', 'title', 'Title', { required: true, ...more });
const text = (more) => f('textarea', 'text', 'Text', { required: true, ...more });
const icon = f('select', 'icon', 'Icon', { required: true, options: optionsFrom(icons) });
const steps = (name, label) => f('rows', name, label, { fields: [title(), text()] });
const figures = (name, label, help) =>
  f('rows', name, label, {
    help,
    fields: [
      f('text', 'value', 'Figure', { required: true, max: 40 }),
      f('text', 'label', 'What it means', { required: true, max: 200 }),
    ],
  });
const cards = (name, label) =>
  f('rows', name, label, {
    fields: [
      title(),
      text(),
      icon,
      f('link', 'href', 'Opens', {
        help: 'For example /donate or #write. Leave empty for no link.',
      }),
      f('text', 'linkLabel', 'Words on the link'),
    ],
  });
const facts = [title(), text(), f('image', 'image', 'Photo', { required: true })];

// Heading, cards, steps and questions: one page of its own for each entry.
const guides = {
  name: 'guides',
  label: 'Guides: volunteer, visit, anthem and more',
  section: 'Pages',
  titleField: 'name',
  fixed: true,
  fields: [
    f('text', 'name', 'Page', { required: true }),
    title({ label: 'Heading' }),
    text({ max: 500 }),
    f('image', 'image', 'Big photo'),
    f('text', 'cardsTitle', 'Heading above the cards'),
    cards('cards', 'Cards'),
    f('text', 'stepsTitle', 'Heading above the steps'),
    steps('steps', 'Steps'),
    f('rows', 'questions', 'Questions people ask', {
      fields: [
        f('text', 'question', 'Question', { required: true }),
        f('textarea', 'answer', 'Answer', { required: true }),
      ],
    }),
    f('text', 'formTitle', 'Heading beside the form'),
    f('textarea', 'formText', 'Text beside the form', { max: 400 }),
  ],
};

export const pages = [
  {
    name: 'page-heads',
    label: 'Top of each page',
    section: 'Pages',
    titleField: 'name',
    fixed: true,
    fields: [
      f('text', 'name', 'Page', { required: true }),
      title({ label: 'Heading' }),
      text({ max: 400 }),
      f('image', 'image', 'Big photo', { help: 'Pages without a photo now do not use one.' }),
    ],
  },
  {
    name: 'site-info',
    label: 'Contact, social links, song and magazine',
    section: 'Pages',
    single: true,
    fields: [
      f('email', 'email', 'Email', { required: true }),
      f('text', 'phone', 'Phone', { required: true }),
      f('text', 'owner', 'Organisation in the footer', { required: true }),
      f('textarea', 'footerText', 'Text in the footer', { required: true, max: 300 }),
      f('textarea', 'description', 'Description for Google', { required: true, max: 300 }),
      f('rows', 'socials', 'Social links', {
        fields: [
          f('text', 'label', 'Name', { required: true }),
          f('link', 'href', 'Address', { required: true }),
        ],
      }),
      f('text', 'songTitle', 'Song: heading', { required: true }),
      f('textarea', 'songText', 'Song: text', { required: true }),
      f('image', 'songImage', 'Song: photo', { required: true }),
      f('link', 'songVideo', 'Song: video', { required: true }),
      f('link', 'songSpotify', 'Song: Spotify'),
      f('link', 'songAppleMusic', 'Song: Apple Music'),
      f('link', 'magazine', 'Magazine: address', { required: true }),
      f('image', 'magazineImage', 'Magazine: photo', { required: true }),
      f('text', 'joinTitle', 'Green band at the end of pages: heading', { required: true }),
      f('textarea', 'joinText', 'Green band at the end of pages: text', { required: true }),
    ],
  },
  guides,
  {
    name: 'home-page',
    label: 'Home',
    section: 'Pages',
    single: true,
    fields: [
      f('text', 'storyTitle', 'Our story: heading', { required: true }),
      f('textarea', 'storyLead', 'Our story: main text', { required: true }),
      f('textarea', 'storyText', 'Our story: small text'),
      figures('numbers', 'What the city is up against', 'Use only figures that have a source.'),
    ],
  },
  {
    name: 'about-page',
    label: 'About us, team and questions',
    section: 'Pages',
    single: true,
    fields: [
      f('textarea', 'whyLead', 'Why we exist: main text', { required: true }),
      f('textarea', 'whyText', 'Why we exist: small text'),
      f('textarea', 'mission', 'Mission', { required: true }),
      f('textarea', 'vision', 'Vision', { required: true }),
      steps('steps', 'How we work'),
      f('rows', 'pillars', 'What we stand for', { fields: [title(), text(), icon] }),
      f('text', 'founderName', 'Founder: name', { required: true }),
      f('text', 'founderRole', 'Founder: role', { required: true }),
      f('image', 'founderPhoto', 'Founder: photo'),
      f('list', 'founderStory', 'Founder: story', { help: 'One paragraph per line.', long: true }),
      f('rows', 'team', 'Team', {
        fields: [
          f('text', 'name', 'Name', { required: true }),
          f('text', 'role', 'Role', { required: true }),
          f('image', 'photo', 'Photo'),
        ],
      }),
      f('rows', 'questions', 'Questions people ask', {
        fields: [
          f('text', 'question', 'Question', { required: true }),
          f('textarea', 'answer', 'Answer', { required: true }),
        ],
      }),
    ],
  },
  {
    name: 'gurugram-page',
    label: 'About Gurugram',
    section: 'Pages',
    single: true,
    fields: [
      f('text', 'introTitle', 'Heading', { required: true }),
      f('list', 'intro', 'Text', { help: 'One paragraph per line.', long: true }),
      figures('facts', 'Figures'),
      f('rows', 'chapters', 'Chapters', {
        fields: [...facts, f('list', 'points', 'Points', { help: 'One per line.' })],
      }),
      f('rows', 'didYouKnow', 'Did you know?', {
        help: 'The first three are also on the home page.',
        fields: facts,
      }),
    ],
  },
  {
    name: 'involve-page',
    label: 'Get involved, donate and events',
    section: 'Pages',
    single: true,
    fields: [
      cards('ways', 'Ways to get involved'),
      f('list', 'donationPoints', 'Donate: points', { help: 'One per line.' }),
      cards('donationUses', 'Donate: where it goes'),
      f('rows', 'eventPhotos', 'Events: photos from the ground', {
        fields: [f('image', 'image', 'Photo', { required: true })],
      }),
      steps('youthClubSteps', 'Youth Action Clubs: steps'),
    ],
  },
  {
    name: 'neighbourhood-page',
    label: 'Register your neighbourhood',
    section: 'Pages',
    single: true,
    fields: [
      f('rows', 'types', 'What counts as a neighbourhood', { fields: [title(), icon] }),
      steps('steps', 'From problem to project'),
      f('list', 'needs', 'What we need from you', { help: 'One per line.' }),
      f('textarea', 'note', 'Good to know', { required: true }),
    ],
  },
  {
    name: 'members-page',
    label: 'Members: how it works and group rules',
    section: 'Pages',
    single: true,
    fields: [
      steps('howItWorks', 'How it works'),
      f('list', 'groupRules', 'Group rules', { help: 'One per line.' }),
    ],
  },
  {
    name: 'legal-page',
    label: 'Privacy and terms',
    section: 'Pages',
    single: true,
    fields: [
      f('blocks', 'privacy', 'Privacy policy', { required: true }),
      f('blocks', 'terms', 'Terms and conditions', {
        help: 'While this is empty the page says that the terms are being finalised.',
      }),
    ],
  },
  {
    name: 'problems',
    label: 'The ten problems',
    section: 'Website content',
    titleField: 'title',
    fixed: true,
    fields: [
      title({ label: 'Name on its page' }),
      f('textarea', 'tagline', 'Line under the name', { required: true, max: 300 }),
      f('image', 'image', 'Big photo', { required: true }),
      f('image', 'sideImage', 'Second photo', { required: true }),
      f('text', 'joinLabel', 'Words on the join button', { required: true }),
      f('textarea', 'summary', 'The problem', { required: true }),
      f('list', 'places', 'Where it is worst', { help: 'One per line.' }),
      f('list', 'causes', 'Why it happens', { help: 'One per line.' }),
      figures('stats', 'Figures', 'Use only figures that have a source.'),
      f('textarea', 'vision', 'The vision', { required: true }),
      steps('solution', 'The solution'),
      figures('goals', 'What we are aiming for'),
      steps('activities', 'Take part in'),
      f('list', 'join', 'Ways to help', { help: 'One per line.' }),
      f('link', 'proposal', 'Proposal (PDF link)'),
      f('boolean', 'isNewCampaign', 'This is a new campaign'),
      f('text', 'nominate', 'Words for “nominate”', { required: true }),
      f('text', 'question', 'Question at the end of the page', { required: true }),
      f('blocks', 'detail', 'Full note'),
      f('list', 'sources', 'Sources', {
        help: 'One web address per line.',
        items: 'link',
        max: 100,
      }),
    ],
  },
  {
    name: 'partner-groups',
    label: 'Kinds of partners',
    section: 'Website content',
    titleField: 'name',
    sort: { order: 1, _id: 1 },
    fields: [
      f('text', 'name', 'Name', { required: true }),
      icon,
      f('select', 'color', 'Colour', { required: true, options: colours }),
      f('image', 'image', 'Big photo'),
      f('text', 'headline', 'Heading', { required: true }),
      f('textarea', 'tagline', 'Text under the heading', { max: 500 }),
      f('list', 'gives', 'What they give', { required: true, help: 'One per line.' }),
      f('list', 'gets', 'What they get', { required: true, help: 'One per line.' }),
      f('text', 'firstStep', 'First step', { required: true }),
      f('list', 'areas', 'Where we can work together', { help: 'One per line.' }),
      f('list', 'offers', 'What we bring', { help: 'One per line.' }),
      f('list', 'steps', 'How it works', {
        help: 'One per line, as “Title – text”. Leave empty for the usual five steps.',
      }),
    ],
  },
  {
    name: 'media',
    label: 'Media library',
    section: 'Website content',
    titleField: 'title',
    sort: { order: 1, _id: 1 },
    fields: [
      title({ help: 'Also read out to people who cannot see the picture.' }),
      f('image', 'src', 'Picture', { required: true }),
      f('select', 'kind', 'Kind', {
        required: true,
        options: optionsFrom(['Campaigns', 'Event posters', 'Press']),
        help: 'Press pictures are also on the success stories page.',
      }),
    ],
  },
  {
    name: 'city-os-page',
    label: 'Texts and lists',
    section: 'City OS',
    single: true,
    fields: [
      f('rows', 'seats', 'Who sits at a table', {
        fields: [
          f('text', 'name', 'Group', { required: true }),
          icon,
          f('text', 'gives', 'Can give', { required: true }),
          f('text', 'asks', 'Asks for', { required: true }),
        ],
      }),
      f('rows', 'samplePlan', 'Sample 90-day plan', {
        fields: [
          f('text', 'days', 'Days', { required: true }),
          title(),
          f('list', 'items', 'Steps', { required: true, help: 'One per line.' }),
        ],
      }),
      f('rows', 'capacities', 'Council: capacities', { fields: [title(), text(), icon] }),
      f('list', 'principles', 'Council: principles', { help: 'One per line.' }),
      steps('decisions', 'Council: first decisions'),
      cards('waysToJoin', 'Marketplace: ways to join'),
      f('rows', 'gatewayRoles', 'Gateway: who can take a seat', {
        fields: [...facts, f('link', 'href', 'Opens', { required: true })],
      }),
      f('list', 'gatewaySteps', 'Gateway: what happens next', { help: 'One per line.' }),
      steps('pilotSteps', 'Sandbox: steps of a pilot'),
      f('rows', 'challenges', 'Sandbox: open challenges', {
        fields: [title(), text(), problemField()],
      }),
      f('rows', 'trends', 'Reports: before and after', {
        help: 'Use only figures that have a source.',
        fields: [
          title(),
          f('select', 'problem', 'Problem', { required: true, options: problemOptions }),
          f('text', 'fromLabel', 'Before: when', { required: true }),
          f('number', 'fromValue', 'Before: number for the bar', { required: true }),
          f('text', 'fromText', 'Before: as shown', { required: true }),
          f('text', 'toLabel', 'After: when', { required: true }),
          f('number', 'toValue', 'After: number for the bar', { required: true }),
          f('text', 'toText', 'After: as shown', { required: true }),
        ],
      }),
    ],
  },
];
