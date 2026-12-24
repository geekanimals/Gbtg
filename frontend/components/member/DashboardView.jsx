'use client';

import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import { problemById } from '@/data/problems';
import { toDate } from '@/lib/format';
import { levelFor } from '@/lib/levels';
import { useApi, usePages } from '@/lib/useApi';
import BadgeRow from './BadgeRow';
import EmailCheckNotice from './EmailCheckNotice';
import { useMember } from './MemberProvider';
import MetricRow from './MetricRow';
import MemberCard from './MemberCard';
import MyEvents from './MyEvents';
import ProofRows from './ProofRows';
import RolePanel from './RolePanel';

export default function DashboardView({ tasks, settings, groups }) {
  const { user } = useMember();
  const { data, error, reload } = useApi('/me/overview');
  const proofs = usePages('/me/proofs?limit=5');

  return (
    <>
      <AppTitle
        title={`Hello, ${user.name.split(' ')[0]}`}
        text="Your points, tasks and groups in one place."
      />
      <EmailCheckNotice />
      {data ? (
        <MetricRow
          items={[
            { icon: 'star', value: data.points, label: 'points' },
            { icon: 'circle-check', value: data.tasksDone, label: 'tasks done' },
            { icon: 'medal', value: levelFor(settings, data.points), label: 'level' },
            {
              icon: 'trophy',
              value: data.rank ? `#${data.rank}` : 'Not ranked',
              label: 'in the city',
            },
          ]}
        />
      ) : (
        <Loading error={error} onRetry={reload} />
      )}

      <RolePanel groups={groups} />

      <Panel title="My proofs">
        {!proofs.items && <Loading error={proofs.error} onRetry={proofs.reload} />}
        {proofs.items?.length === 0 && (
          <EmptyState
            icon="camera"
            title="No proof posted yet"
            text="Do a task, add a photo and the place, and our team checks it."
          >
            <Button href="/tasks">Choose a task</Button>
          </EmptyState>
        )}
        {proofs.items?.length > 0 && <ProofRows proofs={proofs.items} />}
        {proofs.hasMore && (
          <div className="actions">
            <Button variant="line" small onClick={proofs.loadMore} disabled={proofs.isLoading}>
              Show older ones
            </Button>
          </div>
        )}
      </Panel>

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

      <Panel title="My groups" linkLabel="All groups" linkHref="/groups">
        {user.groups.length > 0 ? (
          <RowList
            rows={user.groups.map((id) => ({
              icon: problemById[id].icon,
              color: problemById[id].color,
              title: problemById[id].group,
              href: `/groups/${problemById[id].slug}`,
            }))}
          />
        ) : (
          <EmptyState
            icon="message-circle"
            title="You have not joined a group"
            text="There is one for each problem."
          >
            <Button href="/groups" variant="line">
              See the groups
            </Button>
          </EmptyState>
        )}
      </Panel>

      <MemberCard settings={settings} />

      <MyEvents />

      {data?.entries.length > 0 && (
        <Panel title="How I earned my points">
          <RowList
            rows={data.entries.map((entry) => ({
              key: entry.id,
              icon: 'star',
              title: entry.reason,
              text: toDate(entry.createdAt),
              end: <b>+{entry.points}</b>,
            }))}
          />
        </Panel>
      )}

      <Panel title="Levels and badges">
        <BadgeRow settings={settings} points={data?.points ?? user.points} />
      </Panel>
    </>
  );
}
