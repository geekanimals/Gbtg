'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { hasBackend } from '@/lib/api';
import { levelFor } from '@/lib/levels';
import { useApi } from '@/lib/useApi';
import { useMember } from './MemberProvider';

const css = `
.leaderboard li{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:16px;padding:14px 16px;border-radius:14px}
.leaderboard li:nth-child(odd){background:var(--soft)}
.leaderboard li[data-me=true]{background:var(--mint);box-shadow:inset 0 0 0 1.5px var(--green)}
.leaderboard__rank{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;font-weight:600}
.leaderboard li:nth-child(-n+3) .leaderboard__rank{background:var(--yellow)}
.leaderboard small{display:block;font-size:14px;color:var(--mute)}
.leaderboard__points{font-weight:600;text-align:right}
`;

const periods = [
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
  { value: 'all', label: 'All time' },
];

export default function LeaderboardView({ settings }) {
  const { user } = useMember();
  const [period, setPeriod] = useState('month');
  const { data, error, reload } = useApi(hasBackend ? `/leaderboard?period=${period}` : null);

  return (
    <Panel>
      <Style id="leaderboard" css={css} />
      {hasBackend && <Chips label="Period" options={periods} value={period} onChange={setPeriod} />}
      {hasBackend && !data && <Loading error={error} onRetry={reload} />}
      {(!hasBackend || data?.items.length === 0) && (
        <EmptyState
          icon="trophy"
          title="Nobody is on the board yet"
          text="The first ranks appear after the first checked tasks."
        >
          <Button href="/tasks">Choose a task</Button>
        </EmptyState>
      )}
      {data?.items.length > 0 && (
        <ol className="leaderboard">
          {data.items.map((row) => (
            <li key={row.id} data-me={row.id === user?.id}>
              <span className="leaderboard__rank">{row.rank}</span>
              <span>
                <b>{row.id === user?.id ? `${row.name} (you)` : row.name}</b>
                <small>
                  {[
                    levelFor(settings, row.total),
                    row.area,
                    `${row.tasks} ${row.tasks === 1 ? 'task' : 'tasks'}`,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </small>
              </span>
              <span className="leaderboard__points">
                {row.points}
                <small>points</small>
              </span>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  );
}
