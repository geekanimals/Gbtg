import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Panel from '@/components/ui/Panel';
import Steps from '@/components/ui/Steps';

export const metadata = { title: 'Leaderboard' };

const rules = [
  { title: 'Do a task', text: 'Each task shows its points.' },
  { title: 'Post proof', text: 'Our team checks every photo and place.' },
  { title: 'Move up', text: 'Only checked tasks count, by week, month and all time.' },
];

export default function LeaderboardPage() {
  return (
    <>
      <AppTitle
        title="Leaderboard"
        text="Members, RWAs and companies, ranked by points from checked tasks."
      />
      <Panel>
        <EmptyState
          icon="trophy"
          title="Nobody is on the board yet"
          text="The first ranks appear after the first checked tasks."
        >
          <Button href="/tasks">Choose a task</Button>
        </EmptyState>
      </Panel>
      <Panel title="How points work">
        <Steps items={rules} />
      </Panel>
    </>
  );
}
