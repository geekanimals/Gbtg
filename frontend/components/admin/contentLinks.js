import { problemById } from '@/data/problems';

// Where a list or page is on the website, for the link "See it on the website".
const pages = {
  'home-page': '/',
  'site-info': '/get-involved',
  'about-page': '/about',
  'gurugram-page': '/gurugram',
  'involve-page': '/get-involved',
  'neighbourhood-page': '/register-neighbourhood',
  'members-page': '/members',
  'legal-page': '/privacy',
  'city-os-page': '/city-os',
  media: '/media',
  council: '/city-os/council',
  meetings: '/city-os/council',
  reports: '/city-os/reports',
  ledger: '/action-ledger',
  gurus: '/gurus',
};
const folders = {
  businesses: '/businesses',
  articles: '/news',
  newsletters: '/newsletters',
  events: '/events',
  stories: '/stories',
  organisations: '/directory',
  scams: '/scams',
  tasks: '/tasks',
  projects: '/city-os/marketplace',
  'partner-groups': '/partners',
};

export function websiteLink(name, item) {
  if (pages[name]) return pages[name];
  if (folders[name]) return item.published ? `${folders[name]}/${item.slug}` : null;
  if (name === 'page-heads') return item.slug === 'home' ? '/' : `/${item.slug}`;
  if (name === 'guides') return `/${item.slug}`;
  if (name === 'problems') return `/problems/${problemById[item.slug].slug}`;
  if (name === 'missions') return `/city-os/missions/${problemById[item.slug].slug}`;
  return null;
}
