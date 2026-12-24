import { notFound } from 'next/navigation';
import AppTitle from '@/components/layout/AppTitle';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import Photo from '@/components/ui/Photo';
import RowList from '@/components/ui/RowList';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';
import { getProjects } from '@/lib/content';
import { toDate, toRupees } from '@/lib/format';

const css = `
.project-page{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start}
.project-page>div{display:grid;gap:24px}
.project-update{display:grid;gap:8px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.project-update:last-child{padding-bottom:0;border-bottom:0}
.project-money{display:grid;gap:10px}
.project-money div{display:flex;justify-content:space-between;gap:16px}
.project-money dt{color:var(--mute)}
.project-money dd{font-weight:600}
.project-spending{display:flex;justify-content:space-between;gap:16px;padding-top:14px;border-top:1px solid var(--line);font-size:15px}
.project-spending small{display:block;color:var(--mute)}
.project-spending a{display:block;color:var(--green-strong);text-decoration:underline;text-align:right}
@media(max-width:1180px){.project-page{grid-template-columns:minmax(0,1fr)}}
`;

const partIcons = ['target', 'map', 'search', 'building-2', 'megaphone'];

const findProject = async (params) => {
  const { slug } = await params;
  return (await getProjects()).find((project) => project.slug === slug);
};

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const project = await findProject(params);
  return project ? { title: `Project: ${project.title}` } : {};
}

export default async function ProjectPage({ params }) {
  const project = await findProject(params);
  if (!project) notFound();
  const { color } = problemById[project.problem];
  const used = project.spending.reduce((sum, item) => sum + item.amount, 0);
  const hasMoney = project.budget !== null || project.raised !== null || used > 0;

  return (
    <>
      <Style id="project-page" layer="page" css={css} />
      <Breadcrumb
        items={[{ label: 'Marketplace', href: '/city-os/marketplace' }, { label: project.title }]}
      />
      <AppTitle title={project.title} text={project.summary} />
      <div className="project-page">
        <div>
          <Photo src={project.image} ratio="16/8" sizes="800px" priority />
          {project.goals.length > 0 && (
            <Panel title="What it wants to achieve">
              <div className="grid-3">
                {project.goals.map((goal) => (
                  <Stat key={goal.label} {...goal} color={color} card />
                ))}
              </div>
              <p className="muted" style={{ fontSize: 14 }}>
                {project.proposal
                  ? 'Goals from the project’s proposal.'
                  : 'Goals agreed with partners.'}
              </p>
            </Panel>
          )}
          {project.parts.length > 0 && (
            <Panel title="What the money and time go into">
              <RowList
                rows={project.parts.map((part, index) => ({
                  icon: partIcons[index % partIcons.length],
                  color: color,
                  title: part.title,
                  text: part.text,
                }))}
              />
            </Panel>
          )}
          {project.updates.length > 0 && (
            <Panel title="Updates">
              {project.updates.map((update) => (
                <div className="project-update" key={update.date + update.text}>
                  <p className="muted">{toDate(update.date)}</p>
                  <p>{update.text}</p>
                  {update.image && <Photo src={update.image} ratio="16/9" sizes="800px" />}
                </div>
              ))}
            </Panel>
          )}
        </div>
        <div>
          <Panel title="Support this project">
            <Button href="/partners/corporates#apply" full>
              Fund or adopt it
            </Button>
            <Button href="/get-involved#write" variant="line" full>
              Volunteer
            </Button>
            {project.proposal && (
              <Button href={project.proposal} variant="line" icon="download" full>
                Proposal (PDF)
              </Button>
            )}
          </Panel>
          <Panel title="Money raised and used">
            {hasMoney ? (
              <>
                <dl className="project-money">
                  {project.budget !== null && (
                    <div>
                      <dt>Budget</dt>
                      <dd>{toRupees(project.budget)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Raised</dt>
                    <dd>{toRupees(project.raised || 0)}</dd>
                  </div>
                  <div>
                    <dt>Used</dt>
                    <dd>{toRupees(used)}</dd>
                  </div>
                </dl>
                {project.spending.map((item) => (
                  <p className="project-spending" key={item.date + item.what}>
                    <span>
                      {item.what}
                      <small>{toDate(item.date)}</small>
                    </span>
                    <span>
                      {toRupees(item.amount)}
                      {item.bill && (
                        <a href={item.bill} target="_blank" rel="noopener noreferrer">
                          Bill
                        </a>
                      )}
                    </span>
                  </p>
                ))}
              </>
            ) : (
              <p className="muted">
                Nothing has been recorded yet. Funds, quotes, bills and photos will be shown here at
                every stage.
              </p>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
