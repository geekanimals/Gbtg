// Ids match data/problems.js in the frontend.
export const PROBLEMS = {
  air: 'Air Pollution Free',
  water: 'Water Logging Free',
  clean: 'Clean',
  education: '100% Education',
  hunger: 'Zero Hunger',
  women: 'Women Safe',
  cyber: 'Cyber Safe',
  roads: 'Roads & Traffic',
  green: 'Green',
  united: 'United',
};
export const PROBLEM_IDS = Object.keys(PROBLEMS);

// member: tasks and groups. editor: also content, task checks and posts. admin: everything.
export const ROLES = ['member', 'editor', 'admin'];

export const MISSION_STEPS = [
  'Ask',
  'Validate',
  'Table',
  'Align',
  'Build',
  'Act',
  'Measure',
  'Review',
];

export const MEMBER_SESSION_DAYS = 30;
export const ADMIN_SESSION_HOURS = 12;

// Every member starts here. Each badge below also lifts them one level.
export const FIRST_LEVEL = 'Citizen';

// Points needed for each badge and level until the admin changes them in Settings.
export const DEFAULT_BADGES = [
  { name: 'Bronze', level: 'Contributor', points: 50 },
  { name: 'Silver', level: 'City Builder', points: 200 },
  { name: 'Gold', level: 'Guardian', points: 500 },
  { name: 'Earth Hero', level: 'Legend', points: 1000 },
];

// Pictures the website has as icons (components/ui/Icon.jsx in the frontend).
export const ICONS = [
  'arrow-right',
  'banknote',
  'book-open',
  'briefcase',
  'building-2',
  'calendar',
  'camera',
  'car',
  'chart-column',
  'circle-alert',
  'circle-check',
  'clock',
  'coins',
  'cpu',
  'droplets',
  'file-text',
  'flag',
  'gauge',
  'graduation-cap',
  'hand-heart',
  'handshake',
  'hard-hat',
  'heart',
  'hospital',
  'hotel',
  'house',
  'image',
  'landmark',
  'layers',
  'lightbulb',
  'list-checks',
  'lock',
  'mail',
  'map',
  'map-pin',
  'medal',
  'megaphone',
  'message-circle',
  'network',
  'newspaper',
  'person-standing',
  'phone',
  'piggy-bank',
  'play',
  'radio-tower',
  'recycle',
  'rocket',
  'scale',
  'school',
  'search',
  'shield-check',
  'shopping-bag',
  'soup',
  'sparkles',
  'sprout',
  'star',
  'store',
  'target',
  'train-front',
  'trees',
  'trophy',
  'user',
  'users',
  'wind',
];
