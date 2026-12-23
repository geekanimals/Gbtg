import Faq from '@/components/about/Faq';
import PeopleSection from '@/components/about/PeopleSection';
import JoinBand from '@/components/sections/JoinBand';
import PageCards from '@/components/sections/PageCards';
import PhotoHero from '@/components/sections/PhotoHero';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import Style from '@/components/ui/Style';

export const metadata = {
  title: 'About us',
  description:
    'Give Back To Gurugram bridges the gap between residents, corporates and authorities.',
};

const css = `
.about-aims{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:24px}
.about-aims>div{display:grid;gap:16px;align-content:start;padding:clamp(28px,4vw,48px);border-radius:24px;color:#fff}
.about-aims__mission{background:var(--deep)}
.about-aims__mission h2{color:var(--yellow)}
.about-aims__vision{background:var(--green-strong)}
.about-why{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:20px clamp(32px,7vw,96px)}
.about-why .lead{font-size:clamp(20px,2vw,26px);font-weight:500;line-height:1.45}
@media(max-width:860px){.about-why{grid-template-columns:minmax(0,1fr)}}
`;

const steps = [
  { title: 'Ask', text: 'A neighbourhood names a problem.' },
  { title: 'Check', text: 'We verify it on the ground.' },
  { title: 'Align', text: 'Partners agree who does what.' },
  { title: 'Act', text: 'A 90-day plan begins.' },
  { title: 'Measure', text: 'We go back and share results.' },
];

const pillars = [
  {
    title: 'Sustainability & growth',
    text: 'Practices that preserve the environment, enhance resilience and promote equitable development.',
    icon: 'sprout',
  },
  {
    title: 'Empowerment & inclusion',
    text: 'Opportunities for all members of Gurugram’s diverse community to thrive and succeed.',
    icon: 'users',
  },
  {
    title: 'Collaborative action',
    text: 'Partners pool resources, expertise and networks for greater impact on the city.',
    icon: 'handshake',
  },
  {
    title: 'Community engagement',
    text: 'Every voice is heard, fostering a sense of belonging and collective ownership.',
    icon: 'megaphone',
  },
];

export default function AboutPage() {
  return (
    <>
      <Style id="about" layer="page" css={css} />
      <PhotoHero
        image="/images/site/community.jpg"
        title="It starts with people who live here."
        text="We bring residents, corporates and authorities together to solve what Gurugram struggles with most."
      />

      <Section>
        <div className="about-why">
          <h2>Why we exist</h2>
          <div className="stack">
            <p className="lead">
              Gurugram has people with problems, people with solutions and people with resources.
              They rarely meet.
            </p>
            <p className="muted">
              Our platform serves as a hub where all stakeholders of the city come together to make
              a difference. We believe in the power of community engagement and connection to drive
              positive change.
            </p>
          </div>
        </div>
      </Section>

      <Section background="var(--mint)">
        <div className="about-aims">
          <div className="about-aims__mission">
            <h2>Mission</h2>
            <p>
              To bridge the gap between residents, corporates and authorities, facilitating
              meaningful partnerships that address the needs of our community. We work with the
              police and other government bodies on campaigns that promote safety, well-being,
              sustainability and prosperity in Gurugram.
            </p>
          </div>
          <div className="about-aims__vision">
            <h2>Vision</h2>
            <p>
              A city where every voice is heard and every individual can thrive: a vibrant and
              inclusive Gurugram, built by the collective efforts and talents of its residents.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="How we work" note="The same path for every project, small or large." />
        <Steps items={steps} />
      </Section>

      <Section background="var(--soft)">
        <SectionHead title="What we stand for" />
        <PageCards items={pillars} columns={4} />
      </Section>

      <PeopleSection />
      <Faq />
      <JoinBand />
    </>
  );
}
