import { notFound } from 'next/navigation';
import JoinBand from '@/components/sections/JoinBand';
import StoryList from '@/components/stories/StoryList';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { getStories } from '@/lib/content';

const css = `
.story-points{display:grid;gap:28px;max-width:820px}
.story-points h3{margin-bottom:6px}
.story-note{max-width:820px;padding-top:20px;border-top:1px solid var(--line);font-size:15px;color:var(--mute)}
`;

const findStory = async (params) => {
  const { slug } = await params;
  return (await getStories()).find((story) => story.slug === slug);
};

export async function generateStaticParams() {
  return (await getStories()).map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }) {
  const story = await findStory(params);
  return story ? { title: story.title, description: story.initiative } : {};
}

export default async function StoryPage({ params }) {
  const story = await findStory(params);
  if (!story) notFound();
  const problem = problemById[story.problem];
  const others = (await getStories()).filter((other) => other.slug !== story.slug);

  return (
    <>
      <Section>
        <Style id="story-page" layer="page" css={css} />
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Success Stories', href: '/stories' },
            { label: story.partner },
          ]}
        />
        <div className="split">
          <div className="stack">
            <Tag color={problem.color}>{problem.shortName}</Tag>
            <h1 style={{ fontSize: 'clamp(32px, 4.2vw, 56px)' }}>{story.title}</h1>
            <p className="lead muted">{story.initiative}</p>
          </div>
          <Photo
            src={story.image}
            contain={story.isPoster}
            background="var(--soft)"
            ratio="4/3"
            priority
          />
        </div>
        <div className="story-points">
          {story.points.map((point) => (
            <div key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </div>
          ))}
        </div>
        <p className="story-note">
          Numbers are the ones published on our earlier website in 2025. We are checking them with
          each partner.
        </p>
      </Section>
      <Section background="var(--soft)">
        <SectionHead title="More stories" linkLabel="All stories" linkHref="/stories" />
        <StoryList stories={others.slice(0, 3)} />
      </Section>
      <JoinBand />
    </>
  );
}
