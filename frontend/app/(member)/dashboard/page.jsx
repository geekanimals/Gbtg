import AppTitle from '@/components/layout/AppTitle';
import BadgeRow from '@/components/member/BadgeRow';
import MetricRow from '@/components/member/MetricRow';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import { tasks } from '@/data/members';
import { problemById } from '@/data/problems';

export const metadata = { title: 'My dashboard' };

export default function DashboardPage() {
  return (
    <>
      <AppTitle title="Hello, member" text="Your points, tasks and groups in one place." />
      <MetricRow
        items={[
          { icon: 'star', value: '0', label: 'points' },
          { icon: 'circle-check', value: '0', label: 'tasks done' },
          { icon: 'medal', value: 'None yet', label: 'badge' },
          { icon: 'trophy', value: 'Not ranked', label: 'in the city' },
        ]}
      />
      <Panel title="Start with one of these" linkLabel="All tasks" linkHref="/tasks">
        <RowList
          rows={tasks.slice(0, 3).map((task) => ({
            icon: task.icon,
            color: problemById[task.problem].color,
            title: task.title,
            text: `${task.points} points after checking`,
            href: `/tasks/${task.slug}`,
          }))}
        />
      </Panel>
      <Panel title="My groups">
        <EmptyState
          icon="message-circle"
          title="You have not joined a group"
          text="There is one for each problem."
        >
          <Button href="/groups" variant="line">
            See the groups
          </Button>
        </EmptyState>
      </Panel>
      <Panel title="Badges to earn">
        <BadgeRow locked />
      </Panel>
    </>
  );
}
