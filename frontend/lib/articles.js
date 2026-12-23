import articles from '@/data/content/articles.json';

export { articles };

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));

// Cards need only these fields, so the full text never travels to the browser with a list.
export function toCard({ slug, title, cover, category, dateLabel, readTime }) {
  return { slug, title, cover, category, dateLabel, readTime };
}

// Articles about the same problem first, then the newest others.
export function relatedArticles(category, count = 3, exceptSlug = '') {
  const others = articles.filter((a) => a.slug !== exceptSlug);
  const same = others.filter((a) => a.category === category);
  const rest = others.filter((a) => a.category !== category);
  return [...same, ...rest].slice(0, count);
}
