import NewsletterForm from '@/components/forms/NewsletterForm';
import RowList from '@/components/ui/RowList';
import TextLink from '@/components/ui/TextLink';
import { getNewsletters } from '@/lib/content';
import { toDate } from '@/lib/format';

// The monthly digest on other pages: a form to get it, and the three newest issues.
export default async function LatestIssues() {
  const issues = (await getNewsletters()).slice(0, 3);
  return (
    <div className="split split--top">
      <div className="stack">
        <h2>The Gurugram Monthly</h2>
        <p>What happened this month, who stepped up and what changed.</p>
        <NewsletterForm title="Get it by email" line />
      </div>
      <div className="stack">
        <h3>Newest issues</h3>
        {issues.length > 0 ? (
          <RowList
            rows={issues.map((issue) => ({
              key: issue.slug,
              icon: 'mail',
              title: issue.title,
              text: toDate(issue.date),
              href: `/newsletters/${issue.slug}`,
            }))}
          />
        ) : (
          <p className="muted">The first issue is still to come.</p>
        )}
        <TextLink href="/newsletters">All issues</TextLink>
      </div>
    </div>
  );
}
