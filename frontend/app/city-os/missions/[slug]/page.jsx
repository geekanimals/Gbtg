import { notFound } from 'next/navigation';
import AsksAndGives from '@/components/city-os/AsksAndGives';
import MissionSteps from '@/components/city-os/MissionSteps';
import PlanColumns from '@/components/city-os/PlanColumns';
import AppTitle from '@/components/layout/AppTitle';
import CityMap from '@/components/map/CityMap';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Stat from '@/components/ui/Stat';
import { problemBySlug, problems } from '@/data/problems';

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }) {
  const problem = problemBySlug[(await params).slug];
  return problem ? { title: `${problem.name} mission`, description: problem.vision } : {};
}

export default async function MissionPage({ params }) {
  const problem = problemBySlug[(await params).slug];
  if (!problem) notFound();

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
        <p className="muted">
          The table is not formed yet. We are collecting asks from neighbourhoods and offers from
          partners.
        </p>
        <MissionSteps current="Ask" />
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
        <p className="muted">Who we want at this table, and what each group usually brings.</p>
        <AsksAndGives />
      </Panel>
      <Panel title="What a 90-day plan looks like">
        <PlanColumns color={problem.color} />
      </Panel>
      <Panel title="Projects">
        {problem.proposal ? (
          <RowList
            rows={[
              {
                icon: 'file-text',
                color: problem.color,
                title: `${problem.name}: city proposal`,
                text: 'Ready for partners and funders',
                href: `/city-os/marketplace/${problem.slug}`,
              },
            ]}
          />
        ) : (
          <p className="muted">
            No project proposal yet. This campaign is new, and its plan will be written with the
            first partners.
          </p>
        )}
      </Panel>
    </>
  );
}
