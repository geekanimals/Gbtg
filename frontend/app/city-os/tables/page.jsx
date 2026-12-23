import AppTitle from '@/components/layout/AppTitle';
import AsksAndGives from '@/components/city-os/AsksAndGives';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Tag from '@/components/ui/Tag';
import { problems } from '@/data/problems';

export const metadata = { title: 'Problem Tables' };

export default function TablesPage() {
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
            text: 'Collecting members. First meeting to be announced.',
            href: `/city-os/missions/${problem.slug}`,
            end: <Tag color={problem.color}>Forming</Tag>,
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
