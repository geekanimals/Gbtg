'use client';

import ScoreRing from '@/components/city-os/ScoreRing';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { levelFor } from '@/lib/levels';
import { useApi, usePages } from '@/lib/useApi';
import BadgeRow from './BadgeRow';
import MetricRow from './MetricRow';
import ProofRows from './ProofRows';

const css = `
.my-impact{display:grid;grid-template-columns:300px minmax(0,1fr);gap:24px;align-items:start}
.my-impact>div{display:grid;gap:24px}
@media(max-width:1180px){.my-impact{grid-template-columns:minmax(0,1fr)}}
`;

// The ring fills up towards the next badge.
export default function ImpactView({ settings }) {
  const { data, error, reload } = useApi('/me/overview');
  const proofs = usePages('/me/proofs?limit=10');
  if (!data || !proofs.items) {
    return (
      <Panel>
        <Loading
          error={error || proofs.error}
          onRetry={() => {
            reload();
            proofs.reload();
          }}
        />
      </Panel>
    );
  }
  const next = settings.badges.find((level) => level.points > data.points);

  return (
    <>
      <Style id="my-impact" css={css} />
      <div className="my-impact">
        <Panel>
          <ScoreRing
            title="My points"
            score={data.points}
            max={next?.points || data.points || 1}
            note={
              next
                ? `${next.points - data.points} more to ${next.name}.`
                : 'You have every badge. Thank you!'
            }
          />
        </Panel>
        <div>
          <MetricRow
            items={[
              { icon: 'list-checks', value: data.tasksDone, label: 'tasks done' },
              { icon: 'medal', value: levelFor(settings, data.points), label: 'level' },
              { icon: 'clock', value: data.waiting, label: 'being checked' },
              {
                icon: 'trophy',
                value: data.rank ? `#${data.rank}` : 'Not ranked',
                label: 'in the city',
              },
            ]}
          />
          <Panel title="My contributions">
            {proofs.items.length > 0 ? (
              <ProofRows proofs={proofs.items} />
            ) : (
              <EmptyState icon="hand-heart" title="Nothing recorded yet">
                <Button href="/tasks">Choose a task</Button>
              </EmptyState>
            )}
            {proofs.hasMore && (
              <div className="actions">
                <Button variant="line" small onClick={proofs.loadMore} disabled={proofs.isLoading}>
                  Show older ones
                </Button>
              </div>
            )}
          </Panel>
        </div>
      </div>
      <Panel title="Levels and badges">
        <BadgeRow settings={settings} points={data.points} />
      </Panel>
    </>
  );
}
