// The forms on the guide pages. The types and names match backend/src/validators/forms.js.
const name = { name: 'name', label: 'Full name', required: true, autoComplete: 'name' };
const email = {
  name: 'email',
  label: 'Email',
  type: 'email',
  required: true,
  autoComplete: 'email',
};
const phone = { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' };
const area = { name: 'area', label: 'Sector or area', required: true };
const pick = (field, label, options) => ({
  name: field,
  label,
  type: 'select',
  required: true,
  options,
});
const long = (field, label, more) => ({ name: field, label, type: 'textarea', ...more });

export const guideForms = {
  volunteer: [
    {
      type: 'volunteer',
      submitLabel: 'I want to volunteer',
      fields: [
        name,
        email,
        phone,
        pick('who', 'I am a', [
          'College student',
          'Working person',
          'Home-maker',
          'Senior',
          'Parent, with my child',
          'Teacher, with my class',
        ]),
        pick('interest', 'What interests me most', [
          'Clean and green',
          'Water',
          'Teaching',
          'Safety',
          'Media and design',
          'Events',
        ]),
        area,
        long('message', 'Anything else'),
      ],
    },
  ],
  visit: [
    {
      id: 'visitor',
      type: 'visitor',
      submitLabel: 'Plan my visit',
      fields: [
        name,
        email,
        phone,
        pick('want', 'I would like', ['A guide', 'A host to stay with', 'An experience', 'Advice']),
        {
          name: 'when',
          label: 'When do you come?',
          required: true,
          placeholder: 'For example, 12 to 14 March',
        },
        long('message', 'What do you like?', { required: true }),
      ],
    },
    {
      id: 'host',
      title: 'Are you a member? Be a guide or a host.',
      text: 'Show visitors your Gurugram and earn with it. We talk to you first.',
      type: 'host',
      submitLabel: 'I want to help visitors',
      fields: [
        name,
        email,
        { ...phone, required: true },
        pick('offer', 'I can offer', ['A walk or tour', 'A place to stay', 'An experience']),
        area,
        long('message', 'Tell us about it', { required: true }),
      ],
    },
  ],
  anthem: [
    {
      type: 'anthem',
      submitLabel: 'Send my version',
      fields: [
        name,
        email,
        { name: 'organisation', label: 'School, office or place' },
        {
          name: 'video',
          label: 'Link to the video',
          type: 'url',
          required: true,
          placeholder: 'https://',
        },
        long('message', 'Anything else'),
      ],
    },
  ],
  gurus: [
    {
      id: 'nominate',
      type: 'hero',
      submitLabel: 'Nominate',
      fields: [
        { name: 'hero', label: 'Who is it?', required: true, placeholder: 'Their name' },
        long('why', 'What do they do for the city?', { required: true }),
        { ...name, label: 'Your name' },
        { ...email, label: 'Your email' },
      ],
    },
  ],
  'your-city': [
    {
      type: 'city',
      submitLabel: 'Apply',
      fields: [
        name,
        email,
        phone,
        { name: 'city', label: 'City and country', required: true },
        { name: 'team', label: 'Who is in your team?', required: true },
        long('message', 'What would you start with?', { required: true }),
      ],
    },
  ],
};

export const businessForm = {
  type: 'business',
  submitLabel: 'Apply for a listing',
  fields: [
    {
      name: 'business',
      label: 'Name of the business',
      required: true,
      autoComplete: 'organization',
    },
    pick('kind', 'Kind', [
      'Food and drink',
      'Shop',
      'Health and fitness',
      'Learning',
      'Services',
      'Stay',
      'Other',
    ]),
    { ...name, label: 'Contact person' },
    email,
    { ...phone, required: true },
    area,
    { name: 'link', label: 'Website or Instagram' },
    {
      name: 'offer',
      label: 'Offer for our members',
      placeholder: 'For example, 10% off on weekdays',
    },
    long('message', 'What do you do for the city?'),
  ],
};

export const pressForm = {
  type: 'press',
  submitLabel: 'Write to the media team',
  fields: [
    name,
    { name: 'outlet', label: 'Newspaper, channel or website', required: true },
    email,
    phone,
    long('message', 'What are you working on?', { required: true }),
  ],
};
