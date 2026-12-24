import { site } from '@/data/site';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/profile', '/leaderboard'],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
