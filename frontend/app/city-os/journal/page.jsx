import AppTitle from '@/components/layout/AppTitle';
import ArticleList from '@/components/news/ArticleList';
import LeadArticle from '@/components/news/LeadArticle';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import { magazine } from '@/data/site';
import { articles, toCard } from '@/lib/articles';
import { categoryName } from '@/lib/categories';

export const metadata = { title: 'City Journal' };

export default function JournalPage() {
  const [lead, ...others] = articles;
  const categories = [...new Set(others.map((article) => article.category))].map((value) => ({
    value,
    label: categoryName(value),
  }));
  return (
    <>
      <AppTitle
        title="City Journal"
        text="What is going wrong, what was tried and what could work."
      />
      <Panel>
        <LeadArticle article={lead} />
      </Panel>
      <Panel>
        <ArticleList articles={others.map(toCard)} categories={categories} />
      </Panel>
      <Panel title="The GBTG magazine">
        <p className="muted">Partners, people and projects in one issue.</p>
        <div className="actions">
          <Button href={magazine} variant="line" icon="book-open">
            Read the magazine
          </Button>
        </div>
      </Panel>
    </>
  );
}
