import BusinessList from '@/components/businesses/BusinessList';
import RequestForm from '@/components/forms/RequestForm';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import { businessForm } from '@/data/guideForms';
import { getBusinesses, getPageHead } from '@/lib/content';

export const metadata = {
  title: 'Local businesses',
  description:
    'Cafés, shops and services in Gurugram that support the city, with offers for members.',
};

const steps = [
  { title: 'Apply', text: 'Tell us about your business and your offer.' },
  { title: 'We check', text: 'Our team talks to you before a listing goes online.' },
  { title: 'Carry the badge', text: 'You support the city, and members see it.' },
  { title: 'Welcome members', text: 'They show the member card on their phone.' },
];

export default async function BusinessesPage() {
  const [head, businesses] = await Promise.all([getPageHead('businesses'), getBusinesses()]);
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Local businesses' }]}
        title={head.title}
        text={head.text}
      >
        <Button href="#apply">List your business</Button>
      </PageTitle>
      <Section flush>
        <BusinessList businesses={businesses} />
      </Section>
      <Section background="var(--mint)">
        <SectionHead title="How it works for businesses" />
        <Steps items={steps} />
      </Section>
      <Section background="var(--soft)" id="apply">
        <div className="split split--top">
          <div className="stack">
            <h2>List your business</h2>
            <p className="muted">
              We write back with the next steps and tell you if there is a fee before anything goes
              online.
            </p>
          </div>
          <div className="form-panel">
            <RequestForm subject="List my business" {...businessForm} />
          </div>
        </div>
      </Section>
    </>
  );
}
