import { readFileSync } from 'node:fs';

const read = (name) =>
  JSON.parse(readFileSync(new URL(`../data/content/${name}.json`, import.meta.url), 'utf8'));

const pages = {
  '/about-us': '/about',
  '/about-gurugram': '/gurugram',
  '/our-initiatives': '/problems',
  '/our-initiatives-1': '/problems',
  '/our-initiative/:slug': '/problems/:slug',
  '/cyber-safe/:slug': '/problems/:slug',
  '/blogs': '/news',
  '/blogs/:path*': '/news',
  '/media-library': '/media',
  '/become-a-member': '/members',
  '/apply-for-stakeholder': '/partners',
  '/single-stakeholder/:slug': '/partners',
  '/gurugram-listicles': '/directory',
  '/gurugram-listicles-1': '/directory',
  '/listing/:slug': '/directory',
  '/privacy-policy': '/privacy',
  '/terms-and-conditions': '/terms',
  '/event-details/1930-cyber-walkathon': '/events/1930-cyber-walkathon',
  '/event-details/1930-drum-circle-beat-the-drum-beat-the-threat': '/events/1930-drum-circle',
  '/event-details/:slug': '/events/together-for-gurugram',
  '/all-solutions/:slug': '/problems',
};

// Addresses with unusual characters cannot be matched safely, so they go to the list page.
const isPlain = (address) => /^[\w/-]+$/.test(address);
const fromItems = (items, folder) =>
  items
    .filter((item) => isPlain(item.oldPath))
    .map((item) => ({ source: item.oldPath, destination: `/${folder}/${item.slug}` }));

export const oldAddresses = [
  ...fromItems(read('articles'), 'news'),
  ...fromItems(read('scams'), 'scams'),
  ...fromItems(read('organisations'), 'directory'),
  { source: '/post/:slug', destination: '/news' },
  { source: '/cyber-safe-list/:path*', destination: '/scams' },
  { source: '/stake-holders-all/:path*', destination: '/directory' },
  ...Object.entries(pages).map(([source, destination]) => ({ source, destination })),
].map((rule) => ({ ...rule, permanent: true }));
