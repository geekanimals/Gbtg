// The few fields a card needs, so that whole articles are not sent to the browser.
export function toCard({ slug, title, cover, category, dateLabel, readTime }) {
  return { slug, title, cover, category, dateLabel, readTime };
}

// Same problem first, then the newest of the others.
export function relatedArticles(articles, category, exceptSlug = '', count = 3) {
  const others = articles.filter((article) => article.slug !== exceptSlug);
  const same = others.filter((article) => article.category === category);
  const rest = others.filter((article) => article.category !== category);
  return [...same, ...rest].slice(0, count);
}
