import { notFound } from 'next/navigation';
import { ideaKind } from '@/components/ideas/ideaKinds';
import SupportButton from '@/components/ideas/SupportButton';
import ShareLinks from '@/components/news/ShareLinks';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import TextLink from '@/components/ui/TextLink';
import { problemById } from '@/data/problems';
import { site } from '@/data/site';
import { getIdeas } from '@/lib/content';
import { toDate } from '@/lib/format';

const css = `
.idea-head{display:grid;gap:18px;max-width:940px}
.idea-head h1{font-size:clamp(32px,4.4vw,58px)}
.idea-layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:clamp(32px,6vw,88px);align-items:start}
.idea-layout>div{display:grid;gap:28px}
.idea-layout__text{font-size:17px;line-height:1.7;white-space:pre-line;overflow-wrap:anywhere}
@media(max-width:960px){.idea-layout{grid-template-columns:minmax(0,1fr)}}
`;

const findIdea = async (params) => {
  const { slug } = await params;
  return (await getIdeas()).find((idea) => idea.slug === slug);
};

export async function generateStaticParams() {
  return (await getIdeas()).map((idea) => ({ slug: idea.slug }));
}

export async function generateMetadata({ params }) {
  const idea = await findIdea(params);
  return idea ? { title: idea.title, description: idea.text.slice(0, 157) } : {};
}

export default async function IdeaPage({ params }) {
  const idea = await findIdea(params);
  if (!idea) notFound();
  const problem = problemById[idea.problem];

  return (
    <Section>
      <Style id="idea-page" layer="page" css={css} />
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Campaigns and solutions', href: '/ideas' },
          { label: ideaKind(idea.kind).label },
        ]}
      />
      <div className="idea-head">
        <Tag color={problem.color}>{problem.name}</Tag>
        <h1>{idea.title}</h1>
        <p className="muted">
          {[idea.author, idea.organisation, idea.place, toDate(idea.date)]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>
      <Photo src={idea.photo || problem.image} ratio="21/10" sizes="1400px" priority />
      <div className="idea-layout">
        <div>
          <p className="idea-layout__text">{idea.text}</p>
          <TextLink href={`/problems/${problem.slug}`}>About this problem</TextLink>
        </div>
        <div>
          <Card background="var(--mint)">
            <SupportButton id={idea.id} supporters={idea.supporters} />
          </Card>
          {idea.help && (
            <Card>
              <h2 style={{ fontSize: 20 }}>Help needed</h2>
              <p>{idea.help}</p>
              <TextLink href="/get-involved#write">Offer your help</TextLink>
            </Card>
          )}
          <ShareLinks title={idea.title} url={`${site.url}/ideas/${idea.slug}`} />
        </div>
      </div>
    </Section>
  );
}
