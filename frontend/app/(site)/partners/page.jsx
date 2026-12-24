import JoinBand from '@/components/sections/JoinBand';
import PhotoHero from '@/components/sections/PhotoHero';
import PartnerGroupCard from '@/components/partners/PartnerGroupCard';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { getPageHead, getPartnerGroups } from '@/lib/content';

export const metadata = {
  title: 'Give Back to Get More',
  description: 'Sixteen kinds of partners: what each one gives, gets and does first.',
};

export default async function PartnersPage() {
  const head = await getPageHead('partners');
  const partnerGroups = await getPartnerGroups();
  return (
    <>
      <PhotoHero image={head.image} title={head.title} text={head.text}>
        <Button href="#groups" variant="yellow">
          Find your group
        </Button>
      </PhotoHero>
      <Section id="groups">
        <SectionHead title={`${partnerGroups.length} ways to be a partner`} />
        <div className="grid-2">
          {partnerGroups.map((group) => (
            <PartnerGroupCard key={group.slug} group={group} />
          ))}
        </div>
      </Section>
      <JoinBand
        title="Not sure where you fit?"
        text="Tell us what you have. We will find the match."
      >
        <Button href="/get-involved#write" variant="yellow">
          Talk to us
        </Button>
      </JoinBand>
    </>
  );
}
