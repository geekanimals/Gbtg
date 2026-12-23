import { notFound } from 'next/navigation';
import AppTitle from '@/components/layout/AppTitle';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import Photo from '@/components/ui/Photo';
import RowList from '@/components/ui/RowList';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import { problemBySlug, problems } from '@/data/problems';

const css = `
.project-page{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start}
.project-page>div{display:grid;gap:24px}
@media(max-width:1180px){.project-page{grid-template-columns:minmax(0,1fr)}}
`;

const projects = problems.filter((problem) => problem.proposal);
const partIcons = ['target', 'map', 'search', 'building-2', 'megaphone'];

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }) {
  const problem = problemBySlug[(await params).slug];
  return problem ? { title: `Project: ${problem.name}` } : {};
}

export default async function ProjectPage({ params }) {
  const problem = problemBySlug[(await params).slug];
  if (!problem?.proposal) notFound();

  return (
    <>
      <Style id="project-page" layer="page" css={css} />
      <Breadcrumb
        items={[{ label: 'Marketplace', href: '/city-os/marketplace' }, { label: problem.name }]}
      />
      <AppTitle title={problem.name} text={problem.tagline} />
      <div className="project-page">
        <div>
          <Photo src={problem.image} ratio="16/8" sizes="800px" priority />
          <Panel title="What it wants to achieve">
            <div className="grid-3">
              {problem.goals.map((goal) => (
                <Stat key={goal.label} {...goal} color={problem.color} card />
              ))}
            </div>
            <p className="muted" style={{ fontSize: 14 }}>
              Goals from the 2025 proposal.
            </p>
          </Panel>
          <Panel title="What the money and time go into">
            <RowList
              rows={problem.solution.map((part, index) => ({
                icon: partIcons[index],
                color: problem.color,
                title: part.title,
                text: part.text,
              }))}
            />
          </Panel>
        </div>
        <div>
          <Panel title="Support this project">
            <Button href="/partners/corporates#apply" full>
              Fund or adopt it
            </Button>
            <Button href="/get-involved#write" variant="line" full>
              Volunteer
            </Button>
            <Button href={problem.proposal} variant="line" icon="download" full>
              Proposal (PDF)
            </Button>
          </Panel>
          <Panel title="Money raised and used">
            <p className="muted">
              Nothing has been recorded yet. Funds, quotes, bills and photos will be shown here at
              every stage.
            </p>
          </Panel>
        </div>
      </div>
    </>
  );
}
