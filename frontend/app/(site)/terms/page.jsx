import PageTitle from '@/components/sections/PageTitle';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { site } from '@/data/site';

export const metadata = { title: 'Terms & Conditions', robots: { index: false } };

// The old website had only the website builder's sample text here, so there is
// nothing real to carry over. Replace the box below with the approved terms.
export default function TermsPage() {
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
        title="Terms & conditions"
      />
      <Section flush>
        <EmptyState
          icon="file-text"
          title="Our terms are being finalised"
          text="They will be published on this page. If you have a question before that, write to us."
        >
          <Button href={`mailto:${site.email}`} icon="mail">
            {site.email}
          </Button>
        </EmptyState>
      </Section>
    </>
  );
}
