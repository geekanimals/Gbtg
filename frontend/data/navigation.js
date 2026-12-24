import { problems } from './problems';

// Main menu. Each entry opens a panel with its links.
export const mainMenu = [
  {
    label: 'About',
    href: '/about',
    note: 'Who we are and the city we work for',
    image: '/images/site/community.jpg',
    links: [
      { label: 'About GBTG', note: 'Our story, team and values', icon: 'heart', href: '/about' },
      {
        label: 'About Gurugram',
        note: 'The city, its numbers and maps',
        icon: 'map',
        href: '/gurugram',
      },
      { label: 'Media library', note: 'Photos, press and magazine', icon: 'image', href: '/media' },
      { label: 'City OS', note: 'The city dashboard', icon: 'gauge', href: '/city-os' },
      {
        label: 'Gurus of Gurugram',
        note: 'People and awards',
        icon: 'star',
        href: '/gurus',
      },
      { label: 'Gurugram anthem', note: 'Listen, sing, share', icon: 'play', href: '/anthem' },
      {
        label: 'Give back to your city',
        note: 'Start it where you live',
        icon: 'map-pin',
        href: '/your-city',
      },
      {
        label: 'Questions',
        note: 'Joining, money and partners',
        icon: 'message-circle',
        href: '/about#questions',
      },
    ],
  },
  {
    label: 'Problems & Solutions',
    href: '/problems',
    note: 'Ten problems, ten plans',
    image: '/images/problems/water-hero.jpg',
    links: [
      ...problems.map((p) => ({
        label: p.name,
        icon: p.icon,
        color: p.color,
        href: `/problems/${p.slug}`,
      })),
      { label: 'Scam library', note: '39 scams explained', icon: 'lock', href: '/scams' },
    ],
  },
  {
    label: 'Success Stories',
    href: '/stories',
    note: 'What was done and who did it',
    image: '/images/site/pond.jpg',
    links: [
      { label: 'All stories', note: 'Work with our partners', icon: 'star', href: '/stories' },
      { label: 'Local heroes', note: 'Nominate someone', icon: 'medal', href: '/stories#heroes' },
      { label: 'In the press', note: 'News coverage', icon: 'newspaper', href: '/stories#press' },
      {
        label: 'Past events',
        note: 'What we did together',
        icon: 'calendar',
        href: '/events#past',
      },
    ],
  },
  {
    label: 'Members Only',
    href: '/members',
    note: 'Tasks, points and groups',
    image: '/images/problems/education-hero.jpg',
    links: [
      { label: 'How it works', note: 'Five simple steps', icon: 'list-checks', href: '/members' },
      {
        label: 'My dashboard',
        note: 'Your tasks and badges',
        icon: 'layout-dashboard',
        href: '/dashboard',
      },
      {
        label: 'Give back to get more',
        note: 'Contribute, learn, earn, work',
        icon: 'coins',
        href: '/give-back-to-get-more',
      },
      { label: 'Benefits', note: 'What each member gets', icon: 'heart', href: '/benefits' },
      { label: 'Groups', note: 'One for each problem', icon: 'message-circle', href: '/groups' },
      {
        label: 'Leaderboard',
        note: 'Weekly, monthly, all time',
        icon: 'trophy',
        href: '/leaderboard',
      },
      {
        label: 'Campaigns and solutions',
        note: 'Ideas from members',
        icon: 'lightbulb',
        href: '/ideas',
      },
      { label: 'City OS', note: 'Missions, tables and projects', icon: 'gauge', href: '/city-os' },
    ],
  },
  {
    label: 'Get Involved',
    href: '/get-involved',
    note: 'Give what you can',
    image: '/images/site/clean-drive.jpg',
    links: [
      { label: 'Volunteer', note: 'Do what you love', icon: 'hand-heart', href: '/volunteer' },
      {
        label: 'Become a partner',
        note: '16 kinds of partners',
        icon: 'handshake',
        href: '/partners',
      },
      {
        label: 'Register your neighbourhood',
        note: 'A six-month programme',
        icon: 'house',
        href: '/register-neighbourhood',
      },
      {
        label: 'Host an event',
        note: 'We help you plan it',
        icon: 'calendar',
        href: '/events#host',
      },
      { label: 'Donate', note: 'Fund one fix', icon: 'piggy-bank', href: '/donate' },
      {
        label: 'Action Ledger',
        note: 'Money received and used',
        icon: 'coins',
        href: '/action-ledger',
      },
    ],
  },
  {
    label: 'City News',
    href: '/news',
    note: 'What is happening in Gurugram',
    image: '/images/site/newsletter.jpg',
    links: [
      { label: 'Latest stories', note: 'Sorted by problem', icon: 'newspaper', href: '/news' },
      { label: 'Events', note: 'Upcoming and past', icon: 'calendar', href: '/events' },
      { label: 'City directory', note: 'Find who does what', icon: 'search', href: '/directory' },
      {
        label: 'Local businesses',
        note: 'Offers for members',
        icon: 'store',
        href: '/businesses',
      },
      { label: 'Visit Gurugram', note: 'Guides and hosts', icon: 'map', href: '/visit' },
      {
        label: 'The Gurugram Monthly',
        note: 'The digest by email',
        icon: 'mail',
        href: '/newsletters',
      },
    ],
  },
];

export const footerMenu = [
  {
    title: 'Quick links',
    links: [
      { label: 'About', href: '/about' },
      { label: 'About Gurugram', href: '/gurugram' },
      { label: 'City OS', href: '/city-os' },
      { label: 'Success stories', href: '/stories' },
      { label: 'Events', href: '/events' },
      { label: 'City news', href: '/news' },
      { label: 'The Gurugram Monthly', href: '/newsletters' },
      { label: 'Media library', href: '/media' },
    ],
  },
  {
    title: 'Campaigns',
    links: problems.map((p) => ({ label: p.shortName, href: `/problems/${p.slug}` })),
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Volunteer', href: '/volunteer' },
      { label: 'Become a partner', href: '/partners' },
      { label: 'Register your neighbourhood', href: '/register-neighbourhood' },
      { label: 'City directory', href: '/directory' },
      { label: 'Local businesses', href: '/businesses' },
      { label: 'Visit Gurugram', href: '/visit' },
      { label: 'Donate', href: '/donate' },
      { label: 'Action Ledger', href: '/action-ledger' },
    ],
  },
];

export const memberMenu = [
  { label: 'Overview', icon: 'layout-dashboard', href: '/dashboard' },
  { label: 'Tasks', icon: 'list-checks', href: '/tasks' },
  { label: 'Groups', icon: 'message-circle', href: '/groups' },
  { label: 'My ideas', icon: 'lightbulb', href: '/my-ideas' },
  { label: 'Leaderboard', icon: 'trophy', href: '/leaderboard' },
  { label: 'Profile', icon: 'user', href: '/profile' },
];

export const cityOsMenu = [
  { label: 'Home', icon: 'house', href: '/city-os' },
  { label: 'City Dashboard', icon: 'chart-column', href: '/city-os/dashboard' },
  { label: 'Missions', icon: 'flag', href: '/city-os/missions' },
  { label: 'Marketplace', icon: 'store', href: '/city-os/marketplace' },
  { label: 'Tables', icon: 'users', href: '/city-os/tables' },
  { label: 'Council', icon: 'network', href: '/city-os/council' },
  { label: 'Sandbox', icon: 'rocket', href: '/city-os/sandbox' },
  { label: 'Journal', icon: 'book-open', href: '/city-os/journal' },
  { label: 'Impact Reports', icon: 'file-text', href: '/city-os/reports' },
  { label: 'Stakeholder Gateway', icon: 'handshake', href: '/city-os/gateway', group: 2 },
  { label: 'Directory', icon: 'building-2', href: '/city-os/directory', group: 2 },
  { label: 'My impact', icon: 'user', href: '/city-os/my-impact', group: 2 },
  { label: 'Back to website', icon: 'arrow-left', href: '/', group: 2 },
];
