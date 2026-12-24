import PageTitle from '@/components/sections/PageTitle';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import { getLegalPage, getSite } from '@/lib/content';

export const metadata = { title: 'Terms & Conditions', robots: { index: false } };

// The old website had only sample text here. The approved terms are added in the admin panel
// (Content, Privacy and terms); until then this page says so.
export default async function TermsPage() {
  const [{ terms }, site] = await Promise.all([getLegalPage(), getSite()]);
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
        title="Terms & conditions"
      />
      <Section flush>
        {terms.length > 0 ? (
          <div style={{ maxWidth: 820 }}>
            <RichText blocks={terms} />
          </div>
        ) : (
          <EmptyState
            icon="file-text"
            title="Our terms are being finalised"
            text="They will be published on this page. If you have a question before that, write to us."
          >
            <Button href={`mailto:${site.email}`} icon="mail">
              {site.email}
            </Button>
          </EmptyState>
        )}
      </Section>
    </>
  );
}
