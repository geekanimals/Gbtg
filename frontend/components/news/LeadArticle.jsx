import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import TextLink from '@/components/ui/TextLink';
import { categoryName } from '@/lib/categories';

const css = `
.lead-article{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(24px,4vw,48px);align-items:center}
.lead-article__meta{font-size:14px;font-weight:500;color:var(--green-strong)}
.lead-article h2 a:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}
@media(max-width:860px){.lead-article{grid-template-columns:minmax(0,1fr)}}
`;

export default function LeadArticle({ article }) {
  return (
    <article className="lead-article">
      <Style id="lead-article" css={css} />
      <Photo src={article.cover} ratio="16/10" sizes="(max-width: 860px) 100vw, 700px" priority />
      <div className="stack">
        <p className="lead-article__meta">
          {categoryName(article.category)} · {article.dateLabel}
        </p>
        <h2>
          <Link href={`/news/${article.slug}`}>{article.title}</Link>
        </h2>
        <p className="muted">{article.excerpt}</p>
        <TextLink href={`/news/${article.slug}`}>Read</TextLink>
      </div>
    </article>
  );
}
