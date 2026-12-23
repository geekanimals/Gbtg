// What members can do. Points, badges and members themselves will come from the backend.

export const howItWorks = [
  { title: 'Sign up', text: 'Choose a problem you care about.' },
  { title: 'Take a task', text: 'Pick one near your sector.' },
  { title: 'Post proof', text: 'Add a photo and place.' },
  { title: 'Earn points', text: 'Our team checks each one.' },
  { title: 'Climb the board', text: 'Top members are recognised monthly.' },
];

export const tasks = [
  {
    slug: 'photograph-a-flooded-street',
    title: 'Photograph a flooded street',
    points: 20,
    icon: 'camera',
    problem: 'water',
    text: 'Take one clear photo from a safe place. Add the exact spot and time so the team can check it.',
    rules: ['Stand well away from moving water', 'No faces or number plates', 'Today’s photo only'],
  },
  {
    slug: 'join-a-society-clean-up',
    title: 'Join a society clean-up',
    points: 50,
    icon: 'recycle',
    problem: 'clean',
    text: 'Join a clean-up in your society, school or market. Share one photo from before and one from after.',
    rules: ['Wear gloves', 'Ask before you photograph people', 'Sort dry and wet waste'],
  },
  {
    slug: 'check-a-sapling',
    title: 'Check a sapling',
    points: 15,
    icon: 'sprout',
    problem: 'green',
    text: 'Visit a sapling planted near you. Water it if the soil is dry and tell us how it is doing.',
    rules: ['Add the exact spot', 'One photo of the whole plant', 'Today’s photo only'],
  },
  {
    slug: 'share-the-1930-helpline',
    title: 'Tell an older neighbour about 1930',
    points: 15,
    icon: 'phone',
    problem: 'cyber',
    text: 'Explain what to do in the first hour after a scam: call 1930 and report at cybercrime.gov.in.',
    rules: [
      'Never ask for anyone’s bank details',
      'Save 1930 in their phone',
      'Leave a short note about how it went',
    ],
  },
  {
    slug: 'invite-three-friends',
    title: 'Invite three friends',
    points: 10,
    icon: 'users',
    problem: 'united',
    text: 'Bring three people who live, work or study in Gurugram to the movement.',
    rules: ['Only people who said yes', 'No bulk messages'],
  },
];

export const taskBySlug = Object.fromEntries(tasks.map((t) => [t.slug, t]));

export const badges = [
  { name: 'Bronze', color: '#a9713b' },
  { name: 'Silver', color: '#8c979b' },
  { name: 'Gold', color: '#d9a514' },
  { name: 'Earth Hero', color: '#19994d' },
];

export const groupRules = [
  'Respect everyone',
  'Protect people’s privacy',
  'No sales or spam',
  'Post only what you have checked, with place and date',
];
