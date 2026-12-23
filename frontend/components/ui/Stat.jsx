import Style from './Style';

const css = `
.stat{display:grid;gap:6px;align-content:start}
.stat__value{font-size:clamp(28px,3vw,42px);font-weight:600;line-height:1.15;letter-spacing:-.02em;color:var(--stat-color,var(--green-strong));overflow-wrap:anywhere}
.stat__label{font-size:15px;line-height:1.5;color:var(--stat-label,var(--mute))}
.stat--card{padding:26px;border-radius:var(--radius);background:var(--stat-bg,var(--soft))}
.stat--card .stat__value{font-size:clamp(24px,2.3vw,32px)}
`;

export default function Stat({ value, label, color, labelColor, card = false, background }) {
  return (
    <div
      className={`stat${card ? ' stat--card' : ''}`}
      style={{ '--stat-color': color, '--stat-label': labelColor, '--stat-bg': background }}
    >
      <Style id="stat" css={css} />
      <p className="stat__value">{value}</p>
      <p className="stat__label">{label}</p>
    </div>
  );
}
