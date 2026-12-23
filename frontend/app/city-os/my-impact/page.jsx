import ScoreRing from '@/components/city-os/ScoreRing';
import AppTitle from '@/components/layout/AppTitle';
import BadgeRow from '@/components/member/BadgeRow';
import MetricRow from '@/components/member/MetricRow';
import PreviewNote from '@/components/member/PreviewNote';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';

export const metadata = { title: 'My impact', robots: { index: false } };

const css = `
.my-impact{display:grid;grid-template-columns:300px minmax(0,1fr);gap:24px;align-items:start}
.my-impact>div{display:grid;gap:24px}
@media(max-width:1180px){.my-impact{grid-template-columns:minmax(0,1fr)}}
`;

export default function MyImpactPage() {
  return (
    <>
      <Style id="my-impact" layer="page" css={css} />
      <AppTitle title="My impact" text="Your record of what you gave to the city." />
      <PreviewNote />
      <div className="my-impact">
        <Panel>
          <ScoreRing title="Impact score" note="It starts with your first checked task." />
        </Panel>
        <div>
          <MetricRow
            items={[
              { icon: 'list-checks', value: '0', label: 'activities' },
              { icon: 'clock', value: '0', label: 'hours given' },
              { icon: 'sprout', value: '0', label: 'saplings cared for' },
            ]}
          />
          <Panel title="My contributions">
            <EmptyState icon="hand-heart" title="Nothing recorded yet">
              <Button href="/tasks">Choose a task</Button>
            </EmptyState>
          </Panel>
        </div>
      </div>
      <Panel title="Badges to earn">
        <BadgeRow locked />
      </Panel>
    </>
  );
}
