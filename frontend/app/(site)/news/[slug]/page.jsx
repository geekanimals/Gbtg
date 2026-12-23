import { notFound } from 'next/navigation';
import ShareLinks from '@/components/news/ShareLinks';
import ArticleCard from '@/components/sections/ArticleCard';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';
import { site } from '@/data/site';
import { articleBySlug, articles, relatedArticles } from '@/lib/articles';
import { categoryName } from '@/lib/categories';

const css = `
.article-head{display:grid;gap:18px;max-width:940px}
.article-head h1{font-size:clamp(32px,4.4vw,58px)}
.article-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:clamp(32px,6vw,88px);align-items:start}
.article-layout article{max-width:840px}
.article-layout aside{position:sticky;top:120px;display:grid;gap:28px}
.article-layout .rich-text>p:first-child{font-size:clamp(18px,1.7vw,22px);line-height:1.6;font-weight:500}
@media(max-width:960px){.article-layout{grid-template-columns:minmax(0,1fr)}.article-layout article{max-width:840px}
.article-layout aside{position:static}}
`;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const article = articleBySlug[(await params).slug];
  if (!article) return {};
  const description =
    article.excerpt.length > 160 ? `${article.excerpt.slice(0, 157)}…` : article.excerpt;
  return {
    title: article.title,
    description,
    openGraph: { type: 'article', publishedTime: article.date, images: [article.cover] },
  };
}

export default async function ArticlePage({ params }) {
  const article = articleBySlug[(await params).slug];
  if (!article) notFound();
  const problem = problemById[article.category] || problemById.united;

  return (
    <>
      <Section>
        <Style id="article-page" layer="page" css={css} />
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'City News', href: '/news' },
            { label: categoryName(article.category) },
          ]}
        />
        <div className="article-head">
          <h1>{article.title}</h1>
          <p className="muted">
            {article.author} · <time dateTime={article.date}>{article.dateLabel}</time> ·{' '}
            {article.readTime} read
          </p>
        </div>
        <Photo src={article.cover} ratio="21/10" sizes="1400px" priority />
        <div className="article-layout">
          <article>
            <RichText blocks={article.body} />
          </article>
          <aside>
            <Card background="var(--mint)">
              <h3>Act on this</h3>
              <p>{problem.tagline}</p>
              <Button href={`/problems/${problem.slug}#help`}>See how to help</Button>
            </Card>
            <ShareLinks title={article.title} url={`${site.url}/news/${article.slug}`} />
          </aside>
        </div>
      </Section>
      <Section background="var(--soft)">
        <SectionHead title="More like this" linkLabel="All stories" linkHref="/news" />
        <div className="grid-3">
          {relatedArticles(article.category, 3, article.slug).map((other) => (
            <ArticleCard key={other.slug} article={other} />
          ))}
        </div>
      </Section>
    </>
  );
}
