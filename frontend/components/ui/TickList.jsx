import Icon from './Icon';
import Style from './Style';

const css = `
.tick-list{display:grid;gap:14px}
.tick-list li{display:flex;gap:12px;align-items:flex-start}
.tick-list svg{flex:none;margin-top:3px;color:var(--tick,var(--green))}
`;

export default function TickList({ items, color }) {
  return (
    <ul className="tick-list" style={{ '--tick': color }}>
      <Style id="tick-list" css={css} />
      {items.map((item) => (
        <li key={item}>
          <Icon name="circle-check" size={22} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
