import scams from '@/data/content/scams.json';
import { events } from '@/data/events';
import { cityOsMenu } from '@/data/navigation';
import { partnerGroups } from '@/data/partnerGroups';
import { problems } from '@/data/problems';
import { site } from '@/data/site';
import { stories } from '@/data/stories';
import { articles } from '@/lib/articles';
import { organisations } from '@/lib/organisations';

const pages = [
  '',
  '/about',
  '/gurugram',
  '/problems',
  '/scams',
  '/stories',
  '/events',
  '/news',
  '/media',
  '/get-involved',
  '/partners',
  '/register-neighbourhood',
  '/donate',
  '/directory',
  '/members',
  '/signup',
  '/privacy',
];

export default function sitemap() {
  const list = (folder, items) => items.map((item) => `/${folder}/${item.slug}`);
  const paths = [
    ...pages,
    ...cityOsMenu.map((item) => item.href).filter((href) => href.startsWith('/city-os')),
    ...list('problems', problems),
    ...list('scams', scams),
    ...list('stories', stories),
    ...list('events', events),
    ...list('partners', partnerGroups),
    ...list('directory', organisations),
  ];
  return [
    ...paths.map((path) => ({ url: `${site.url}${path}` })),
    ...articles.map((article) => ({
      url: `${site.url}/news/${article.slug}`,
      lastModified: article.date,
    })),
  ];
}
