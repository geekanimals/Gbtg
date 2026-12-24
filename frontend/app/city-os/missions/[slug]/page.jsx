import { notFound } from 'next/navigation';
import AsksAndGives from '@/components/city-os/AsksAndGives';
import MeetingList from '@/components/city-os/MeetingList';
import MissionSteps from '@/components/city-os/MissionSteps';
import PlanColumns from '@/components/city-os/PlanColumns';
import ReportList from '@/components/city-os/ReportList';
import ScoreRing from '@/components/city-os/ScoreRing';
import AppTitle from '@/components/layout/AppTitle';
import CityMap from '@/components/map/CityMap';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Stat from '@/components/ui/Stat';
import { problems } from '@/data/problems';
import { getMeetings, getMissions, getProblems, getProjects, getReports } from '@/lib/content';

const findProblem = async (params) => {
  const { slug } = await params;
  return (await getProblems()).find((problem) => problem.slug === slug);
};

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }) {
  const problem = await findProblem(params);
  return problem ? { title: `${problem.name} mission`, description: problem.vision } : {};
}

export default async function MissionPage({ params }) {
  const problem = await findProblem(params);
  if (!problem) notFound();
  const [missions, allProjects, allMeetings, allReports] = await Promise.all([
    getMissions(),
    getProjects(),
    getMeetings(),
    getReports(),
  ]);
  const mission = missions[problem.id];
  const projects = allProjects.filter((project) => project.problem === problem.id);
  const meetings = allMeetings.filter((meeting) => meeting.group === problem.id);
  const reports = allReports.filter((report) => report.problem === problem.id);

  return (
    <>
      <Breadcrumb
        items={[{ label: 'Missions', href: '/city-os/missions' }, { label: problem.name }]}
      />
      <AppTitle title={problem.name} text={problem.vision}>
        <Button href="/city-os/gateway" small>
          Take a seat
        </Button>
      </AppTitle>
      <Panel title="Where this mission stands">
        <p className="muted">{mission.note}</p>
        <MissionSteps current={mission.step} />
        {mission.score !== null && (
          <ScoreRing title="Mission score" score={mission.score} note="From checked results." />
        )}
      </Panel>
      {problem.stats.length > 1 && (
        <Panel title="Reported figures" linkLabel="Sources" linkHref={`/problems/${problem.slug}`}>
          <div className="grid-4">
            {problem.stats.map((stat) => (
              <Stat key={stat.label} {...stat} color={problem.color} card />
            ))}
          </div>
        </Panel>
      )}
      {problem.mapPlaces.length > 0 && (
        <Panel title="Where to look first">
          <CityMap points={problem.mapPlaces.map((name) => ({ name, color: problem.color }))} />
        </Panel>
      )}
      <Panel title="Asks and gives" linkLabel="Directory" linkHref="/city-os/directory">
        <p className="muted">
          {mission.members.length > 0
            ? 'Who sits at this table, and what each one brings.'
            : 'Who we want at this table, and what each group usually brings.'}
        </p>
        <AsksAndGives members={mission.members} />
      </Panel>
      <Panel title={mission.plan.length > 0 ? 'The 90-day plan' : 'What a 90-day plan looks like'}>
        <PlanColumns color={problem.color} plan={mission.plan} />
      </Panel>
      <Panel title="Projects">
        {projects.length > 0 ? (
          <RowList
            rows={projects.map((project) => ({
              icon: 'file-text',
              color: problem.color,
              title: project.title,
              text: project.status,
              href: `/city-os/marketplace/${project.slug}`,
            }))}
          />
        ) : (
          <p className="muted">
            No project proposal yet. This campaign is new, and its plan will be written with the
            first partners.
          </p>
        )}
      </Panel>
      {meetings.length > 0 && (
        <Panel title="Meetings">
          <MeetingList meetings={meetings} color={problem.color} />
        </Panel>
      )}
      {reports.length > 0 && (
        <Panel title="Impact reports" linkLabel="All reports" linkHref="/city-os/reports">
          <ReportList reports={reports} />
        </Panel>
      )}
    </>
  );
}
