import AppTitle from '@/components/layout/AppTitle';
import LeaderboardView from '@/components/member/LeaderboardView';
import Panel from '@/components/ui/Panel';
import Steps from '@/components/ui/Steps';
import { getSettings } from '@/lib/content';

export const metadata = { title: 'Leaderboard' };

const rules = [
  { title: 'Do a task', text: 'Each task shows its points.' },
  { title: 'Post proof', text: 'Our team checks every photo and place.' },
  { title: 'Move up', text: 'Only checked tasks count, by week, month and all time.' },
];

export default async function LeaderboardPage() {
  const settings = await getSettings();
  return (
    <>
      <AppTitle title="Leaderboard" text="Members ranked by points from checked tasks." />
      <LeaderboardView settings={settings} />
      <Panel title="How points work">
        <Steps items={rules} />
      </Panel>
    </>
  );
}
