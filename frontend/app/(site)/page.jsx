import ArticleCard from '@/components/sections/ArticleCard';
import EventCard from '@/components/sections/EventCard';
import FactCards from '@/components/sections/FactCards';
import GiveAndGetPicker from '@/components/sections/GiveAndGetPicker';
import JoinBand from '@/components/sections/JoinBand';
import OrganisationLogos from '@/components/sections/OrganisationLogos';
import PhotoHero from '@/components/sections/PhotoHero';
import ProblemTiles from '@/components/sections/ProblemTiles';
import SongSection from '@/components/sections/SongSection';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import TextLink from '@/components/ui/TextLink';
import { didYouKnow } from '@/data/city';
import { events } from '@/data/events';
import { partnerGroups } from '@/data/partnerGroups';
import { song } from '@/data/site';
import { articles } from '@/lib/articles';
import { organisations } from '@/lib/organisations';

const css = `
.home-tiles{padding-top:24px}
.home-story{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:32px clamp(32px,6.5vw,96px)}
.home-story>div{display:grid;gap:20px;align-content:start;justify-items:start}
@media(max-width:860px){.home-story{grid-template-columns:minmax(0,1fr)}}
@media(max-width:760px){.home-tiles{padding-top:16px}}
`;

const cityNumbers = [
  { value: '153', label: 'places prone to waterlogging' },
  { value: '1,100–1,600', label: 'tonnes of waste a day, most of it untreated' },
  { value: '32,755', label: 'cybercrime complaints in 2023' },
  { value: '144 µg/m³', label: 'average PM2.5 in winter 2024–25, against a guideline of 15' },
];

export default function HomePage() {
  const pickerGroups = [
    'residents',
    'rwas',
    'schools-and-colleges',
    'corporates',
    'ngos',
    'hospitals',
    'media',
  ].map((slug) => partnerGroups.find((group) => group.slug === slug));
  const publicBodies = organisations.filter((o) => o.category === 'government');

  return (
    <>
      <Style id="home" layer="page" css={css} />
      <PhotoHero
        tall
        image="/images/site/hero-saplings.jpg"
        title="Let’s fix Gurugram, together."
        text="Join the citizen-powered movement solving the city’s biggest problems. Open to everyone who lives, works or studies here."
      >
        <Button href="/signup" variant="yellow">
          Join the movement
        </Button>
        <Button href={song.video} variant="ghost" icon="play">
          Watch the city song
        </Button>
      </PhotoHero>

      <div className="container home-tiles">
        <ProblemTiles />
      </div>

      <Section>
        <div className="home-story">
          <div>
            <h2>Gurugram gives us so much. Let’s give back.</h2>
            <TextLink href="/about">Read our story</TextLink>
          </div>
          <div>
            <p className="lead">
              Give Back To Gurugram brings residents, companies, schools and government to one
              table. People bring problems. Others bring skills, money or time. We connect them,
              start small and show what changed.
            </p>
            <p className="muted">It is a permanent city platform, not a one-time campaign.</p>
          </div>
        </div>
      </Section>

      <Section background="var(--deep)" color="#fff">
        <SectionHead
          onDark
          title="What the city is up against"
          note="Reported figures. Each problem page lists where they come from."
        />
        <div className="grid-4">
          {cityNumbers.map((item) => (
            <Stat key={item.value} {...item} color="var(--yellow)" labelColor="#fff" />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          title="Give back to get more"
          note="Tell us who you are. See what you can give, what you get and one simple first step."
          linkLabel="See all 16 groups"
          linkHref="/partners"
        />
        <GiveAndGetPicker groups={pickerGroups} />
      </Section>

      <Section background="var(--soft)">
        <SectionHead
          title="Meet us on the ground"
          note="Walks, drives and gatherings across the city."
          linkLabel="All events"
          linkHref="/events"
        />
        <div className="grid-3">
          {events.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          title="Working with"
          note="Civic bodies, police and public partners."
          linkLabel="City directory"
          linkHref="/directory"
        />
        <OrganisationLogos organisations={publicBodies} />
      </Section>

      <Section background="var(--mint)">
        <SectionHead title="Did you know?" linkLabel="About Gurugram" linkHref="/gurugram" />
        <FactCards facts={didYouKnow.slice(0, 3)} />
      </Section>

      <SongSection />

      <Section>
        <SectionHead
          title="City news"
          note="Stories, explainers and updates by problem."
          linkLabel="All stories"
          linkHref="/news"
        />
        <div className="grid-3">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </Section>

      <JoinBand />
    </>
  );
}
