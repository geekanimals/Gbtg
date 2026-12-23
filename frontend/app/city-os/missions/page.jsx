import MissionSteps from '@/components/city-os/MissionSteps';
import AppTitle from '@/components/layout/AppTitle';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import { problems } from '@/data/problems';

export const metadata = { title: 'Missions' };

export default function MissionsPage() {
  return (
    <>
      <AppTitle
        title="Missions"
        text="Ten shared priorities. The council picks three to five to lead each year."
      />
      <Panel title="All missions">
        <RowList
          rows={problems.map((problem) => ({
            icon: problem.icon,
            color: problem.color,
            title: problem.name,
            text: problem.tagline,
            href: `/city-os/missions/${problem.slug}`,
          }))}
        />
      </Panel>
      <Panel title="How a mission moves">
        <MissionSteps />
      </Panel>
    </>
  );
}
