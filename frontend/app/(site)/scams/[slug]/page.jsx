import { notFound } from 'next/navigation';
import ScamCard from '@/components/scams/ScamCard';
import CallBand from '@/components/sections/CallBand';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import TickList from '@/components/ui/TickList';
import { getScams } from '@/lib/content';

const firstHour = [
  'Call 1930 and report at cybercrime.gov.in as soon as you can',
  'Call your bank on the number printed on your card and block the account or card',
  'Keep messages, numbers and transaction details as proof',
  'Never share an OTP, PIN or CVV with anyone who calls you',
];

export async function generateStaticParams() {
  return (await getScams()).map((scam) => ({ slug: scam.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const scam = (await getScams()).find((item) => item.slug === slug);
  return scam ? { title: scam.name, description: scam.text } : {};
}

export default async function ScamPage({ params }) {
  const { slug } = await params;
  const scams = await getScams();
  const scam = scams.find((item) => item.slug === slug);
  if (!scam) notFound();
  const similar = scams.filter((s) => s.group === scam.group && s.slug !== slug).slice(0, 3);

  return (
    <>
      <Section>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Scam library', href: '/scams' },
            { label: scam.name },
          ]}
        />
        <div className="split split--top">
          <div className="stack">
            <h1>{scam.name}</h1>
            <p className="lead">{scam.text}</p>
            <h3>If it happens to you</h3>
            <TickList items={firstHour} color="var(--cyber)" />
          </div>
          <Photo
            src={scam.image}
            alt={`${scam.name} poster`}
            ratio="4/5"
            contain
            background="var(--soft)"
          />
        </div>
        <CallBand color="var(--cyber)">
          Cybercrime helpline: <a href="tel:1930">1930</a>
        </CallBand>
      </Section>
      {similar.length > 0 && (
        <Section background="var(--soft)">
          <SectionHead title="Similar scams" linkLabel="All scams" linkHref="/scams" />
          <div className="grid-3">
            {similar.map((item) => (
              <ScamCard key={item.slug} scam={item} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
