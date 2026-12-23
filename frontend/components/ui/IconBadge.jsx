import Icon from './Icon';
import Style from './Style';

const css = `
.icon-badge{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:999px;background:var(--badge-bg,var(--mint));color:var(--badge-ink,var(--green))}
.icon-badge--square{border-radius:14px}
`;

export default function IconBadge({ name, size = 48, background, color, square = false }) {
  return (
    <>
      <Style id="icon-badge" css={css} />
      <span
        className={`icon-badge${square ? ' icon-badge--square' : ''}`}
        style={{ width: size, height: size, '--badge-bg': background, '--badge-ink': color }}
      >
        <Icon name={name} size={Math.round(size * 0.46)} />
      </span>
    </>
  );
}
