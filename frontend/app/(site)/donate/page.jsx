import DonationForm from '@/components/forms/DonationForm';
import PageCards from '@/components/sections/PageCards';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import TickList from '@/components/ui/TickList';

export const metadata = {
  title: 'Donate',
  description: 'Choose one city problem and fund a fix.',
};

const uses = [
  { title: 'Recharge wells', text: 'Rain goes back into the ground.', icon: 'droplets' },
  { title: 'Saplings and care', text: 'Trees that are watched after planting.', icon: 'sprout' },
  {
    title: 'Cyber sessions',
    text: 'Trainers and kits for schools and RWAs.',
    icon: 'shield-check',
  },
];

export default function DonatePage() {
  return (
    <>
      <Section>
        <div className="split split--top">
          <div className="stack">
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 66px)' }}>Fund a fix, not a slogan.</h1>
            <p className="lead muted">
              Choose one problem, or let us send it where it is needed most.
            </p>
            <Photo src="/images/problems/green-hero.jpg" ratio="16/10" />
            <TickList items={['You choose the problem', 'An update when the project moves']} />
          </div>
          <div className="form-panel form-panel--line">
            <DonationForm />
          </div>
        </div>
      </Section>
      <Section background="var(--mint)">
        <SectionHead title="Where it goes" />
        <PageCards items={uses} />
      </Section>
    </>
  );
}
