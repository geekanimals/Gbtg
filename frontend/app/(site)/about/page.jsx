import Faq from '@/components/about/Faq';
import PeopleSection from '@/components/about/PeopleSection';
import JoinBand from '@/components/sections/JoinBand';
import PageCards from '@/components/sections/PageCards';
import PhotoHero from '@/components/sections/PhotoHero';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import Style from '@/components/ui/Style';
import { getAboutPage, getPageHead } from '@/lib/content';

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

export default async function AboutPage() {
  const head = await getPageHead('about');
  const page = await getAboutPage();
  return (
    <>
      <Style id="about" layer="page" css={css} />
      <PhotoHero image={head.image} title={head.title} text={head.text} />

      <Section>
        <div className="about-why">
          <h2>Why we exist</h2>
          <div className="stack">
            <p className="lead">{page.whyLead}</p>
            <p className="muted">{page.whyText}</p>
          </div>
        </div>
      </Section>

      <Section background="var(--mint)">
        <div className="about-aims">
          <div className="about-aims__mission">
            <h2>Mission</h2>
            <p>{page.mission}</p>
          </div>
          <div className="about-aims__vision">
            <h2>Vision</h2>
            <p>{page.vision}</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="How we work" note="The same path for every project, small or large." />
        <Steps items={page.steps} />
      </Section>

      <Section background="var(--soft)">
        <SectionHead title="What we stand for" />
        <PageCards items={page.pillars} columns={4} />
      </Section>

      <PeopleSection page={page} />
      <Faq questions={page.questions} />
      <JoinBand />
    </>
  );
}
