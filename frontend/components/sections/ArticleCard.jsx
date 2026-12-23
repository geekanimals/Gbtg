import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import { categoryName } from '@/lib/categories';

const css = `
.article-card{display:grid;gap:16px;align-content:start}
.article-card__meta{font-size:14px;font-weight:500;color:var(--green-strong)}
.article-card h3{margin-top:6px}
.article-card__read{margin-top:8px;font-size:14px;color:var(--mute)}
.article-card:hover h3{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
`;

export default function ArticleCard({ article }) {
  return (
    <Link className="article-card" href={`/news/${article.slug}`}>
      <Style id="article-card" css={css} />
      <Photo src={article.cover} ratio="16/10" sizes="(max-width: 760px) 100vw, 380px" />
      <div>
        <p className="article-card__meta">
          {categoryName(article.category)} · {article.dateLabel}
        </p>
        <h3>{article.title}</h3>
        <p className="article-card__read">{article.readTime} read</p>
      </div>
    </Link>
  );
}
