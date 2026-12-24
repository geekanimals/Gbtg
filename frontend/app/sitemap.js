import { cityOsMenu } from '@/data/navigation';
import { problems } from '@/data/problems';
import { site } from '@/data/site';
import {
  getArticles,
  getBusinesses,
  getEvents,
  getIdeas,
  getNewsletters,
  getOrganisations,
  getPartnerGroups,
  getScams,
  getStories,
} from '@/lib/content';

const pages = [
  '',
  '/about',
  '/gurugram',
  '/problems',
  '/scams',
  '/stories',
  '/events',
  '/news',
  '/newsletters',
  '/media',
  '/get-involved',
  '/partners',
  '/register-neighbourhood',
  '/donate',
  '/action-ledger',
  '/ideas',
  '/volunteer',
  '/benefits',
  '/give-back-to-get-more',
  '/visit',
  '/anthem',
  '/gurus',
  '/your-city',
  '/businesses',
  '/directory',
  '/members',
  '/signup',
  '/privacy',
];

export default async function sitemap() {
  const [
    articles,
    events,
    organisations,
    scams,
    stories,
    partnerGroups,
    ideas,
    newsletters,
    businesses,
  ] = await Promise.all([
    getArticles(),
    getEvents(),
    getOrganisations(),
    getScams(),
    getStories(),
    getPartnerGroups(),
    getIdeas(),
    getNewsletters(),
    getBusinesses(),
  ]);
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
    ...list('ideas', ideas),
    ...list('newsletters', newsletters),
    ...list('businesses', businesses),
  ];
  return [
    ...paths.map((path) => ({ url: `${site.url}${path}` })),
    ...articles.map((article) => ({
      url: `${site.url}/news/${article.slug}`,
      lastModified: article.date,
    })),
  ];
}
