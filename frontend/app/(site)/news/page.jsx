import NewsletterForm from '@/components/forms/NewsletterForm';
import ArticleList from '@/components/news/ArticleList';
import LeadArticle from '@/components/news/LeadArticle';
import PageTitle from '@/components/sections/PageTitle';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import TextLink from '@/components/ui/TextLink';
import { toCard } from '@/lib/articles';
import { categoryName } from '@/lib/categories';
import { getArticles, getPageHead } from '@/lib/content';

export const metadata = {
  title: 'City News',
  description: 'Updates, explainers and stories about Gurugram, sorted by problem.',
};

export default async function NewsPage() {
  const head = await getPageHead('news');
  const articles = await getArticles();
  const [lead, ...others] = articles;
  const categories = [...new Set(articles.map((article) => article.category))].map((value) => ({
    value,
    label: categoryName(value),
  }));

  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'City News' }]}
        title={head.title}
        text={head.text}
      />
      <Section flush>
        {lead && <LeadArticle article={lead} />}
        <ArticleList articles={others.map(toCard)} categories={categories} />
      </Section>
      <Section background="var(--yellow)" id="newsletter">
        <div className="split">
          <Photo src="/images/site/newsletter.jpg" ratio="16/9" />
          <div className="stack">
            <h2>The Gurugram Monthly</h2>
            <p>What happened this month, who stepped up and what changed.</p>
            <NewsletterForm title="Get it by email" />
            <TextLink href="/newsletters">Read past issues</TextLink>
          </div>
        </div>
      </Section>
    </>
  );
}
