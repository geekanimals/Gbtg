import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { ninetyDayPlan } from '@/data/cityOs';

const css = `
.plan-columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px}
.plan-columns>li{display:grid;gap:14px;align-content:start;padding:22px;border-radius:14px;background:var(--mint)}
.plan-columns h3{font-size:18px}
.plan-columns__days{font-size:14px;font-weight:500;color:var(--plan)}
`;

export default function PlanColumns({ color = 'var(--green-strong)' }) {
  return (
    <ol className="plan-columns" style={{ '--plan': color }}>
      <Style id="plan-columns" css={css} />
      {ninetyDayPlan.map((part) => (
        <li key={part.days}>
          <div>
            <p className="plan-columns__days">{part.days}</p>
            <h3>{part.title}</h3>
          </div>
          <TickList items={part.items} color={color} />
        </li>
      ))}
    </ol>
  );
}
