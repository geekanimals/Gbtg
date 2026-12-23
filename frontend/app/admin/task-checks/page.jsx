import AppTitle from '@/components/layout/AppTitle';
import MetricRow from '@/components/member/MetricRow';
import EmptyState from '@/components/ui/EmptyState';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import { tasks } from '@/data/members';
import { problemById } from '@/data/problems';

export const metadata = { title: 'Admin: task checks' };

export default function TaskChecksPage() {
  return (
    <>
      <AppTitle title="Task checks" text="Approve or send back the proof members post." />
      <MetricRow
        items={[
          { icon: 'clock', value: '0', label: 'waiting' },
          { icon: 'circle-check', value: '0', label: 'checked today' },
          { icon: 'arrow-left', value: '0', label: 'sent back' },
        ]}
      />
      <Panel title="Waiting for a check">
        <EmptyState
          icon="circle-check"
          title="Nothing to check"
          text="Photos and places from members will be listed here after the backend is connected."
        />
      </Panel>
      <Panel title="Live tasks">
        <RowList
          rows={tasks.map((task) => ({
            icon: task.icon,
            color: problemById[task.problem].color,
            title: task.title,
            text: `${task.points} points`,
            href: `/tasks/${task.slug}`,
          }))}
        />
      </Panel>
    </>
  );
}
