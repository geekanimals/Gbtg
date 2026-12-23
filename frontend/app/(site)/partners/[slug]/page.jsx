import { notFound } from 'next/navigation';
import RequestForm from '@/components/forms/RequestForm';
import GiveAndGet from '@/components/sections/GiveAndGet';
import OrganisationLogos from '@/components/sections/OrganisationLogos';
import PhotoHero from '@/components/sections/PhotoHero';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { partnerGroups } from '@/data/partnerGroups';
import { problems } from '@/data/problems';
import { organisations } from '@/lib/organisations';

const css = `
.partner-badge{width:fit-content;padding:10px 18px;border-radius:999px;background:var(--yellow);color:var(--ink);font-size:15px;font-weight:500}
`;

const photos = {
  corporates: '/images/site/city-offices.jpg',
  government: '/images/site/city-towers.jpg',
  'schools-and-colleges': '/images/site/students.jpg',
  ngos: '/images/problems/green-hero.jpg',
  transport: '/images/site/rapid-metro.jpg',
  rwas: '/images/problems/united-1.jpg',
};

// Which directory entries to show for a group
const directoryTypes = {
  government: 'government',
  corporates: 'corporates',
  'schools-and-colleges': 'schools',
  ngos: 'ngos',
  malls: 'malls',
  media: 'media',
  'real-estate': 'real-estate',
};

const defaultSteps = [
  { title: 'Contact', text: 'Write to us or book a call.' },
  { title: 'Choose', text: 'Pick the problems you care about.' },
  { title: 'Plan', text: 'Agree who does what, dates and measures.' },
  { title: 'Launch', text: 'Work begins on the ground.' },
  { title: 'Report', text: 'See results and next steps.' },
];

// "Initiate Contact – Schedule a call." -> { title, text }
const toStep = (line) => {
  const [title, ...rest] = line.split(' – ');
  return { title, text: rest.join(' – ') };
};

export function generateStaticParams() {
  return partnerGroups.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const group = partnerGroups.find((item) => item.slug === slug);
  return group ? { title: `Partner with us: ${group.name}`, description: group.headline } : {};
}

export default async function PartnerGroupPage({ params }) {
  const { slug } = await params;
  const group = partnerGroups.find((item) => item.slug === slug);
  if (!group) notFound();
  const listed = organisations.filter((o) => o.category === directoryTypes[slug]);

  return (
    <>
      <Style id="partner-page" layer="page" css={css} />
      <PhotoHero
        image={photos[slug] || '/images/site/community.jpg'}
        title={group.headline}
        text={group.tagline}
        badge={<p className="partner-badge">For {group.name}</p>}
      >
        <Button href="#apply" variant="yellow">
          Start a conversation
        </Button>
      </PhotoHero>

      <Section>
        <SectionHead title="What you give, what you get" />
        <GiveAndGet group={group} startHref="#apply" />
      </Section>

      {group.areas && (
        <Section background="var(--soft)">
          <div className="split split--top">
            <div className="stack">
              <h2>Where we can work together</h2>
              <TickList items={group.areas} />
            </div>
            {group.offers.length > 0 && (
              <div className="stack">
                <h2>What we bring</h2>
                <TickList items={group.offers} />
              </div>
            )}
          </div>
        </Section>
      )}

      <Section>
        <SectionHead title="How it works" />
        <Steps items={group.steps ? group.steps.map(toStep) : defaultSteps} />
      </Section>

      {listed.length > 0 && (
        <Section background="var(--mint)">
          <SectionHead
            title="In our city directory"
            note={`${group.name} of Gurugram we have profiled so far.`}
            linkLabel="Open the directory"
            linkHref="/directory"
          />
          <OrganisationLogos organisations={listed} />
        </Section>
      )}

      <Section id="apply">
        <div className="split split--top">
          <div className="stack">
            <h2>Apply as a partner</h2>
            <p className="muted">Tell us who you are. We will write back to plan a first call.</p>
          </div>
          <div className="form-panel form-panel--soft">
            <RequestForm
              subject={`Partner application: ${group.name}`}
              submitLabel="Send application"
              extraAnswers={[{ label: 'Applying as', value: group.name }]}
              fields={[
                {
                  name: 'organisation',
                  label: 'Organisation name',
                  required: true,
                  placeholder: 'Name shown on the site',
                  autoComplete: 'organization',
                },
                { name: 'name', label: 'Contact person', required: true, autoComplete: 'name' },
                {
                  name: 'email',
                  label: 'Work email',
                  type: 'email',
                  required: true,
                  autoComplete: 'email',
                },
                { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
                {
                  name: 'problem',
                  label: 'What would you like to support?',
                  type: 'select',
                  options: ['Not sure yet', ...problems.map((p) => p.shortName)],
                },
                { name: 'message', label: 'Anything else', type: 'textarea' },
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
