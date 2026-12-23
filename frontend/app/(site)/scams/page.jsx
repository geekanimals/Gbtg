import ScamLibrary from '@/components/scams/ScamLibrary';
import JoinBand from '@/components/sections/JoinBand';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import scams from '@/data/content/scams.json';

export const metadata = {
  title: 'Cyber Scam Library',
  description: `${scams.length} common cyber scams explained simply. Lost money? Call 1930 first.`,
};

export default function ScamsPage() {
  return (
    <>
      <PageTitle
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Cyber Safe Gurugram', href: '/problems/cyber-safe-gurugram' },
          { label: 'Scam library' },
        ]}
        title={`${scams.length} scams, explained simply.`}
        text="Search by name or by what happened to you."
      />
      <Section flush>
        <ScamLibrary scams={scams} />
      </Section>
      <JoinBand
        title="Lost money? Call 1930 first."
        text="The faster you report, the better the chance of stopping the transfer. You can also report at cybercrime.gov.in."
      >
        <Button href="tel:1930" variant="yellow" icon="phone">
          Call 1930
        </Button>
        <Button href="https://cybercrime.gov.in" variant="ghost">
          Report online
        </Button>
      </JoinBand>
    </>
  );
}
