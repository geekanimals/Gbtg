import MissionSteps from '@/components/city-os/MissionSteps';
import AppTitle from '@/components/layout/AppTitle';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Tag from '@/components/ui/Tag';
import { getMissions, getProblems } from '@/lib/content';

export const metadata = { title: 'Missions' };

export default async function MissionsPage() {
  const [missions, problems] = await Promise.all([getMissions(), getProblems()]);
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
            end: missions[problem.id].isLead ? <Tag color={problem.color}>Lead mission</Tag> : null,
          }))}
        />
      </Panel>
      <Panel title="How a mission moves">
        <MissionSteps />
      </Panel>
    </>
  );
}
