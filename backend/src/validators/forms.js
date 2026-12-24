import { z } from 'zod';
import { email, phone } from './account.js';

// The forms on the website. Each answer has a label for the admin panel and a check.
// The names are the `name` of the inputs in the frontend.

const text = (label, { max = 200, required = true } = {}) => {
  const check = z
    .string({ error: `${label} is needed` })
    .trim()
    .max(max);
  return { label, check: required ? check.min(1, `${label} is needed`) : check.default('') };
};
const long = (label, required = true) => text(label, { max: 4000, required });
const optional = (label) => text(label, { required: false });

const mail = { label: 'Email', check: email };
const optionalMail = {
  label: 'Email',
  check: z.union([z.literal(''), email], { error: 'Please check the email address' }).default(''),
};
const requiredPhone = {
  label: 'Phone',
  check: z
    .string({ error: 'Phone is needed' })
    .trim()
    .min(7, 'Please check the phone number')
    .pipe(phone),
};
const optionalPhone = { label: 'Phone', check: phone.default('') };

const forms = {
  involve: {
    title: 'Get involved',
    fields: {
      name: text('Name'),
      email: mail,
      phone: optionalPhone,
      interest: text('Wants to'),
      problem: optional('Problem'),
      message: long('Message'),
    },
  },
  partner: {
    title: 'Partner application',
    fields: {
      group: text('Applying as'),
      organisation: text('Organisation'),
      name: text('Contact person'),
      email: mail,
      phone: optionalPhone,
      problem: optional('Wants to support'),
      message: long('Anything else', false),
    },
  },
  neighbourhood: {
    title: 'Neighbourhood registration',
    fields: {
      neighbourhood: text('Neighbourhood or group'),
      type: text('Kind of group'),
      name: text('Name'),
      phone: requiredPhone,
      email: optionalMail,
      need: long('Problem worth solving'),
    },
  },
  'host-event': {
    title: 'Host an event',
    fields: {
      name: text('Name'),
      organisation: optional('Organisation'),
      phone: requiredPhone,
      problem: optional('Problem'),
      plan: long('What they want to host'),
    },
  },
  hero: {
    title: 'Local hero nomination',
    fields: {
      hero: text('Who is it'),
      why: long('What they do for the city'),
      name: text('Nominated by'),
      email: mail,
    },
  },
  donation: {
    title: 'Donation pledge',
    fields: {
      often: text('How often'),
      amount: text('Amount'),
      other: optional('Other amount in ₹'),
      support: text('Support'),
      name: text('Name'),
      email: mail,
    },
  },
  gateway: {
    title: 'City OS: wants a seat',
    fields: {
      name: text('Organisation or name'),
      email: mail,
      role: text('Is a'),
      gives: text('Can give', { max: 1000 }),
      asks: text('Needs', { max: 1000, required: false }),
    },
  },
  'print-copy': {
    title: 'The Gurugram Monthly: printed copy',
    fields: {
      name: text('Name'),
      email: mail,
      phone: requiredPhone,
      address: long('Address'),
      copies: text('How many'),
    },
  },
  volunteer: {
    title: 'Volunteer',
    fields: {
      name: text('Name'),
      email: mail,
      phone: optionalPhone,
      who: text('Is a'),
      interest: text('Interest'),
      area: text('Sector or area'),
      message: long('Anything else', false),
    },
  },
  visitor: {
    title: 'Visitor: plan a visit',
    fields: {
      name: text('Name'),
      email: mail,
      phone: optionalPhone,
      want: text('Would like'),
      when: text('When'),
      message: long('Likes'),
    },
  },
  host: {
    title: 'Member offers to guide or host',
    fields: {
      name: text('Name'),
      email: mail,
      phone: requiredPhone,
      offer: text('Offers'),
      area: text('Sector or area'),
      message: long('About it'),
    },
  },
  anthem: {
    title: 'Anthem: a new version',
    fields: {
      name: text('Name'),
      email: mail,
      organisation: optional('School, office or place'),
      video: text('Video', { max: 600 }),
      message: long('Anything else', false),
    },
  },
  city: {
    title: 'Start in another city',
    fields: {
      name: text('Name'),
      email: mail,
      phone: optionalPhone,
      city: text('City and country'),
      team: text('Team', { max: 600 }),
      message: long('Would start with'),
    },
  },
  business: {
    title: 'Business wants a listing',
    fields: {
      business: text('Business'),
      kind: text('Kind'),
      name: text('Contact person'),
      email: mail,
      phone: requiredPhone,
      area: text('Sector or area'),
      link: optional('Website or Instagram'),
      offer: optional('Offer for members'),
      message: long('Does for the city', false),
    },
  },
  press: {
    title: 'Media: wants to talk to us',
    fields: {
      name: text('Name'),
      outlet: text('Outlet'),
      email: mail,
      phone: optionalPhone,
      message: long('Working on'),
    },
  },
  sandbox: {
    title: 'Innovation Sandbox: solution',
    fields: {
      name: text('Team or company'),
      email: mail,
      challenge: text('Challenge'),
      solution: long('Solution'),
    },
  },
};

export const FORM_TYPES = Object.entries(forms).map(([value, form]) => ({
  value,
  label: form.title,
}));

export const formRequestCheck = z.object({
  type: z.enum(Object.keys(forms), { error: 'This form is not known' }),
  values: z.record(z.string(), z.unknown()).default({}),
  website: z.string().default(''), // hidden on the page; only robots fill it
});

export const formCheck = (type) =>
  z.object(
    Object.fromEntries(
      Object.entries(forms[type].fields).map(([name, field]) => [name, field.check]),
    ),
  );

export const formTitle = (type) => forms[type].title;

export const toAnswers = (type, values) =>
  Object.entries(forms[type].fields)
    .filter(([name]) => values[name])
    .map(([name, field]) => ({ label: field.label, value: values[name] }));

export const rsvpCheck = z.object({
  name: text('Name').check,
  email,
  phone: phone.default(''),
  organisation: optional('Organisation').check,
});
