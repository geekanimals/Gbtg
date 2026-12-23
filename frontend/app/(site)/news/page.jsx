import NewsletterForm from '@/components/forms/NewsletterForm';
import ArticleList from '@/components/news/ArticleList';
import LeadArticle from '@/components/news/LeadArticle';
import PageTitle from '@/components/sections/PageTitle';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import { articles, toCard } from '@/lib/articles';
import { categoryName } from '@/lib/categories';

export const metadata = {
  title: 'City News',
  description: 'Updates, explainers and stories about Gurugram, sorted by problem.',
};

export default function NewsPage() {
  const [lead, ...others] = articles;
  const categories = [...new Set(articles.map((article) => article.category))].map((value) => ({
    value,
    label: categoryName(value),
  }));

  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'City News' }]}
        title="City news"
        text="Updates, explainers and stories, sorted by problem."
      />
      <Section flush>
        <LeadArticle article={lead} />
        <ArticleList articles={others.map(toCard)} categories={categories} />
      </Section>
      <Section background="var(--yellow)" id="newsletter">
        <div className="split">
          <Photo src="/images/site/newsletter.jpg" ratio="16/9" />
          <div className="stack">
            <h2>City news in your inbox</h2>
            <p>Local issues, events and what got fixed.</p>
            <NewsletterForm title="Your email address" />
          </div>
        </div>
      </Section>
    </>
  );
}
