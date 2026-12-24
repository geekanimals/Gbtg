import Faq from '@/components/about/Faq';
import DonationForm from '@/components/forms/DonationForm';
import PageCards from '@/components/sections/PageCards';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import TickList from '@/components/ui/TickList';
import { getGuide, getInvolvePage, getPageHead } from '@/lib/content';

export const metadata = {
  title: 'Donate',
  description: 'Choose one city problem and fund a fix.',
};

export default async function DonatePage() {
  const [head, page, guide] = await Promise.all([
    getPageHead('donate'),
    getInvolvePage(),
    getGuide('donate'),
  ]);
  return (
    <>
      <Section>
        <div className="split split--top">
          <div className="stack">
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 66px)' }}>{head.title}</h1>
            <p className="lead muted">{head.text}</p>
            <Photo src={head.image} ratio="16/10" />
            <TickList items={page.donationPoints} />
          </div>
          <div className="form-panel form-panel--line">
            <DonationForm amounts={guide.cards} />
          </div>
        </div>
      </Section>
      <Section background="var(--mint)">
        <SectionHead
          title="Where it goes"
          linkLabel="See the Action Ledger"
          linkHref="/action-ledger"
        />
        <PageCards items={page.donationUses} />
      </Section>
      {guide.questions.length > 0 && <Faq questions={guide.questions} />}
    </>
  );
}
