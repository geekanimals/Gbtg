import CityMap from '@/components/map/CityMap';
import FactCards from '@/components/sections/FactCards';
import JoinBand from '@/components/sections/JoinBand';
import PhotoHero from '@/components/sections/PhotoHero';
import ProblemTiles from '@/components/sections/ProblemTiles';
import SongSection from '@/components/sections/SongSection';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { places } from '@/data/map';
import { getGurugramPage, getPageHead } from '@/lib/content';

export const metadata = {
  title: 'About Gurugram',
  description: 'The city, its story, how it moves, how it works and what needs fixing.',
};

const css = `
.city-chapters{display:grid;gap:clamp(48px,6vw,88px)}
@media(min-width:861px){.city-chapters .split:nth-child(even)>:first-child{order:2}}
`;

export default async function GurugramPage() {
  const head = await getPageHead('gurugram');
  const page = await getGurugramPage();
  return (
    <>
      <Style id="gurugram" layer="page" css={css} />
      <PhotoHero image={head.image} title={head.title} text={head.text} />

      <Section>
        <div className="split split--top">
          <h2>{page.introTitle}</h2>
          <div className="stack">
            {page.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="grid-4 stat-pairs">
          {page.facts.map((fact) => (
            <Stat key={fact.label} {...fact} />
          ))}
        </div>
      </Section>

      <Section flush>
        <div className="city-chapters">
          {page.chapters.map((chapter) => (
            <div className="split" key={chapter.title}>
              <Photo src={chapter.image} ratio="4/3" />
              <div className="stack">
                <h2>{chapter.title}</h2>
                <p>{chapter.text}</p>
                <TickList items={chapter.points} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section background="var(--deep)" color="#fff">
        <SectionHead onDark title="What needs fixing" note="Ten problems we work on." />
        <ProblemTiles />
      </Section>

      <Section>
        <SectionHead title="The district" note="From Pataudi in the west to Sohna in the south." />
        <CityMap points={Object.keys(places).map((name) => ({ name }))} />
        <div className="actions">
          <Button href="/city-os/dashboard" icon="arrow-right">
            See the problems on the map
          </Button>
        </div>
      </Section>

      <Section background="var(--mint)">
        <SectionHead title="Did you know?" />
        <FactCards facts={page.didYouKnow} />
      </Section>

      <SongSection />
      <JoinBand />
    </>
  );
}
