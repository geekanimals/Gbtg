import { notFound } from 'next/navigation';
import ActivityList from '@/components/problem/ActivityList';
import CyberHelp from '@/components/problem/CyberHelp';
import OtherCampaigns from '@/components/problem/OtherCampaigns';
import ProblemFacts from '@/components/problem/ProblemFacts';
import YouthClubs from '@/components/problem/YouthClubs';
import ArticleCard from '@/components/sections/ArticleCard';
import CallBand from '@/components/sections/CallBand';
import JoinBand from '@/components/sections/JoinBand';
import PageCards from '@/components/sections/PageCards';
import PhotoHero from '@/components/sections/PhotoHero';
import JoinButton from '@/components/member/JoinButton';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import IconBadge from '@/components/ui/IconBadge';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { problems } from '@/data/problems';
import { relatedArticles } from '@/lib/articles';
import { getArticles, getProblems } from '@/lib/content';

const css = `
.problem-badge{display:flex;align-items:center;gap:10px;width:fit-content;padding:10px 18px;border-radius:999px;color:#fff;font-size:15px;font-weight:500}
.problem-vision{display:grid;gap:20px;max-width:980px}
.problem-vision p:first-child{font-weight:500;font-size:18px}
.problem-vision p:last-child{font-size:clamp(27px,3.5vw,48px);font-weight:600;line-height:1.22;letter-spacing:-.024em}
.problem-parts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:16px}
.problem-parts h3{font-size:19px}
.problem-goals .stat__value{font-size:clamp(44px,5.4vw,72px)}
.problem-goals .stat__label{font-size:18px;color:var(--ink)}
.problem-group{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding:24px 32px;border:1px solid var(--line);border-radius:var(--radius);background:#fff}
.problem-group div{flex:1;min-width:200px}
.problem-group h3{font-size:20px}
@media(max-width:560px){.problem-group{padding:20px}}
`;

const partIcons = ['target', 'map', 'search', 'building-2', 'megaphone'];

const findProblem = async (params) => {
  const { slug } = await params;
  return (await getProblems()).find((problem) => problem.slug === slug);
};

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }) {
  const problem = await findProblem(params);
  if (!problem) return {};
  return {
    title: problem.name,
    description: problem.tagline,
    openGraph: { images: [problem.image] },
  };
}

export default async function ProblemPage({ params }) {
  const problem = await findProblem(params);
  if (!problem) notFound();
  const related = relatedArticles(await getArticles(), problem.id);

  return (
    <>
      <Style id="problem-page" layer="page" css={css} />
      <PhotoHero
        image={problem.image}
        title={problem.name}
        text={problem.tagline}
        badge={
          <p className="problem-badge" style={{ background: problem.color }}>
            <Icon name={problem.icon} size={20} />
            {problem.shortName}
          </p>
        }
      >
        <JoinButton
          href={`/signup?problem=${problem.id}`}
          memberHref={`/groups/${problem.slug}`}
          memberLabel="Open the group"
          variant="yellow"
        >
          {problem.joinLabel}
        </JoinButton>
        {problem.proposal ? (
          <Button href={problem.proposal} variant="ghost" icon="download">
            Read the proposal (PDF)
          </Button>
        ) : (
          <Button href="/get-involved" variant="ghost">
            See how to help
          </Button>
        )}
      </PhotoHero>

      {problem.id === 'women' && (
        <Section tight>
          <CallBand color={problem.color}>
            In danger? Call <a href="tel:112">112</a>. Women’s helpline: <a href="tel:181">181</a>
          </CallBand>
        </Section>
      )}

      <Section>
        <ProblemFacts problem={problem} />
      </Section>

      <Section background={problem.color} color="#fff">
        <div className="problem-vision">
          <p>The vision</p>
          <p>{problem.vision}</p>
        </div>
      </Section>

      <Section>
        <SectionHead
          title={problem.isNew ? 'The plan' : 'The solution'}
          note="Five parts that work together, run with residents, companies and civic bodies."
        />
        <div className="problem-parts">
          {problem.solution.map((part, index) => (
            <Card key={part.title}>
              <IconBadge
                name={partIcons[index % partIcons.length]}
                background={problem.color}
                color="#fff"
              />
              <h3>{part.title}</h3>
              <p>{part.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="var(--mint)">
        <SectionHead
          title="What we are aiming for"
          note={
            problem.isNew
              ? 'This campaign is new. Targets will be agreed with partners and shown here.'
              : 'Goals from the 2025 proposal. Results are added here once they are checked.'
          }
        />
        {problem.goals.length > 0 && (
          <div className="grid-3 problem-goals">
            {problem.goals.map((goal) => (
              <Stat key={goal.label} {...goal} color={problem.color} />
            ))}
          </div>
        )}
      </Section>

      <Section>
        <SectionHead title="Take part in" />
        <ActivityList problem={problem} />
      </Section>

      {problem.id === 'education' && <YouthClubs />}
      {problem.id === 'cyber' && <CyberHelp color={problem.color} />}

      <Section background="var(--soft)" id="help">
        <SectionHead title="Ways to help" />
        {problem.join.length > 0 && problem.id !== 'cyber' && (
          <div style={{ maxWidth: 860 }}>
            <TickList items={problem.join} color={problem.color} />
          </div>
        )}
        <PageCards
          color={problem.color}
          items={[
            {
              title: 'Volunteer',
              text: 'Give a few hours to a drive, survey or session near you.',
              icon: 'hand-heart',
              href: '/get-involved',
            },
            {
              title: 'CSR partner',
              text: 'Fund or adopt one project and get a clear impact report.',
              icon: 'handshake',
              href: '/partners/corporates',
            },
            {
              title: problem.nominate,
              text: 'Tell us where help is needed and who can lead locally.',
              icon: 'map-pin',
              href: '/register-neighbourhood',
            },
          ]}
        />
        <div className="problem-group">
          <IconBadge name="message-circle" background={problem.color} color="#fff" />
          <div>
            <h3>{problem.group}</h3>
            <p className="muted">The members’ group for this problem</p>
          </div>
          <Button href={`/groups/${problem.slug}`} variant="line">
            See the group
          </Button>
        </div>
      </Section>

      <Section>
        <SectionHead title="Read more" linkLabel="All stories" linkHref="/news" />
        <div className="grid-3">
          {related.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </Section>

      <Section flush>
        <OtherCampaigns currentId={problem.id} />
      </Section>

      <JoinBand
        title={problem.question}
        text="Tell us the place and a good time to call. Our team will take it from there."
      >
        <Button href="/get-involved#write" variant="yellow">
          Let’s talk
        </Button>
      </JoinBand>
    </>
  );
}
