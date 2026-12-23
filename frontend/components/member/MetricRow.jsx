import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';

const css = `
.metric-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(max(min(44%,150px),(100% - (var(--columns) - 1)*16px)/var(--columns)),1fr));gap:16px}
.metric-row li{display:grid;gap:10px;align-content:start;padding:22px;border-radius:var(--radius);background:#fff}
.panel .metric-row li{background:var(--soft)}
@media(max-width:374px){.metric-row{gap:10px}.metric-row li{padding:16px 14px}}
.metric-row svg{color:var(--metric,var(--green))}
.metric-row b{font-size:clamp(23px,2.1vw,29px);font-weight:600;line-height:1.2;letter-spacing:-.015em}
.metric-row span{font-size:14px;line-height:1.45;color:var(--mute)}
`;

// items: [{ icon, value, label, color }]
export default function MetricRow({ items }) {
  return (
    <ul className="metric-row" style={{ '--columns': items.length % 4 === 0 ? 4 : 3 }}>
      <Style id="metric-row" css={css} />
      {items.map((item) => (
        <li key={item.label} style={{ '--metric': item.color }}>
          <Icon name={item.icon} />
          <b>{item.value}</b>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
