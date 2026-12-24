import NewsletterForm from '@/components/forms/NewsletterForm';
import RequestForm from '@/components/forms/RequestForm';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import RowList from '@/components/ui/RowList';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import { getNewsletters, getPageHead } from '@/lib/content';
import { toDate } from '@/lib/format';

export const metadata = {
  title: 'The Gurugram Monthly',
  description: 'City news from Gurugram by email, once a month. Read all past issues.',
};

const printFields = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
  {
    name: 'address',
    label: 'Address',
    type: 'textarea',
    required: true,
    autoComplete: 'street-address',
  },
  {
    name: 'copies',
    label: 'How many?',
    type: 'select',
    required: true,
    options: ['1', '2 to 5', '6 to 20', 'More than 20'],
  },
];

const inside = [
  { title: 'What happened', text: 'Drives, events and decisions of the month.' },
  { title: 'Who stepped up', text: 'People and groups who did something for the city.' },
  { title: 'What changed', text: 'What is fixed now, and what is still open.' },
];

export default async function NewslettersPage() {
  const [head, issues] = await Promise.all([getPageHead('newsletters'), getNewsletters()]);
  return (
    <>
      <PageTitle
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'City News', href: '/news' },
          { label: 'The Gurugram Monthly' },
        ]}
        title={head.title}
        text={head.text}
      />
      <Section background="var(--mint)" tight>
        <NewsletterForm title="Get the next issue by email" line />
      </Section>
      <Section>
        <SectionHead title="What is inside" />
        <Steps items={inside} />
      </Section>
      <Section flush>
        <SectionHead title="Past issues" />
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
          <EmptyState
            icon="mail"
            title="The first issue is still to come"
            text="Leave your email above and it comes to your inbox."
          />
        )}
      </Section>
      <Section background="var(--soft)" id="print">
        <div className="split split--top">
          <div className="stack">
            <h2>Ask for a printed copy</h2>
            <p className="muted">
              For your home, school, office or waiting room. We write back and tell you if a printed
              copy is available.
            </p>
          </div>
          <div className="form-panel">
            <RequestForm
              type="print-copy"
              subject="Printed copy of The Gurugram Monthly"
              submitLabel="Ask for a copy"
              fields={printFields}
            />
          </div>
        </div>
      </Section>
      <Section>
        <div className="split">
          <div className="stack">
            <h2>Support an issue</h2>
            <p className="muted">
              Companies can support an issue from their CSR. Their name is shown as “Supported by”,
              apart from the news.
            </p>
          </div>
          <div className="actions">
            <Button href="/partners/corporates#apply">Talk to us</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
