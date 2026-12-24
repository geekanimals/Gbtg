import Style from '@/components/ui/Style';

const css = `
.trend-bars{display:grid;gap:16px}
.trend-bars h3{font-size:18px}
.trend-bars dl{display:grid;gap:12px;margin:0}
.trend-bars dl>div{display:grid;gap:6px}
.trend-bars dt{font-size:14px;color:var(--mute)}
.trend-bars dd{display:flex;align-items:center;gap:12px;margin:0;font-weight:600}
.trend-bars i{display:block;width:calc(var(--share)*.74);min-width:6px;height:26px;border-radius:0 6px 6px 0;background:var(--trend)}
.trend-bars div:first-child>dd>i{opacity:.45}
`;

// Two bars drawn to the same scale: an earlier figure and a later one.
export default function TrendBars({ trend, color }) {
  const points = [
    { label: trend.fromLabel, value: trend.fromValue, text: trend.fromText },
    { label: trend.toLabel, value: trend.toValue, text: trend.toText },
  ];
  const most = Math.max(...points.map((point) => point.value)) || 1;
  return (
    <div className="trend-bars" style={{ '--trend': color }}>
      <Style id="trend-bars" css={css} />
      <h3>{trend.title}</h3>
      <dl>
        {points.map((point) => (
          <div key={point.label}>
            <dt>{point.label}</dt>
            <dd>
              <i style={{ '--share': `${(point.value / most) * 100}%` }} aria-hidden="true" />
              {point.text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
