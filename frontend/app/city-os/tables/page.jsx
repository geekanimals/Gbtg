import AppTitle from '@/components/layout/AppTitle';
import AsksAndGives from '@/components/city-os/AsksAndGives';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Tag from '@/components/ui/Tag';
import { problems } from '@/data/problems';
import { getMissions } from '@/lib/content';

export const metadata = { title: 'Problem Tables' };

const statusText = {
  Forming: 'Collecting members. First meeting to be announced.',
  Active: 'Meeting and working on its plan.',
  Paused: 'On hold for now.',
  Finished: 'The work of this table is done.',
};

export default async function TablesPage() {
  const missions = await getMissions();
  return (
    <>
      <AppTitle
        title="Problem Tables"
        text="A working group for each problem. People who have the problem sit with people who can help."
      />
      <Panel title="Ten tables">
        <RowList
          rows={problems.map((problem) => ({
            icon: problem.icon,
            color: problem.color,
            title: `${problem.shortName} Table`,
            text: statusText[missions[problem.id].tableStatus],
            href: `/city-os/missions/${problem.slug}`,
            end: <Tag color={problem.color}>{missions[problem.id].tableStatus}</Tag>,
          }))}
        />
      </Panel>
      <Panel title="Who sits at a table">
        <AsksAndGives />
      </Panel>
      <Panel title="Your problem is not here?">
        <p className="muted">
          Ask for a new table. We check the facts and find who should be in the room.
        </p>
        <div className="actions">
          <Button href="/get-involved#write" variant="line">
            Ask for a table
          </Button>
        </div>
      </Panel>
    </>
  );
}
