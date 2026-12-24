import DashboardView from '@/components/member/DashboardView';
import MemberOnly from '@/components/member/MemberOnly';
import { getPartnerGroups, getSettings, getTasks } from '@/lib/content';

export const metadata = { title: 'My dashboard' };

export default async function DashboardPage() {
  const [tasks, settings, groups] = await Promise.all([
    getTasks(),
    getSettings(),
    getPartnerGroups(),
  ]);
  return (
    <MemberOnly
      heading="My dashboard"
      icon="layout-dashboard"
      title="Your dashboard is waiting"
      text="Log in to see your points, tasks and groups."
    >
      <DashboardView tasks={tasks} settings={settings} groups={groups} />
    </MemberOnly>
  );
}
