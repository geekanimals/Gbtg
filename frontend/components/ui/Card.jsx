import Style from './Style';

const css = `
.card{display:flex;flex-direction:column;gap:14px;padding:clamp(22px,2.2vw,30px);border:1px solid var(--line);border-radius:var(--radius);background:var(--card-bg,#fff)}
.card--plain{border-color:transparent}
.card p{color:var(--mute)}
.card__end{margin-top:auto}
`;

// White box with a border, or a plain coloured one when `background` is set.
export default function Card({ as: Tag = 'div', background, className = '', children, ...rest }) {
  return (
    <Tag
      className={`card${background ? ' card--plain' : ''} ${className}`}
      style={{ '--card-bg': background }}
      {...rest}
    >
      <Style id="card" css={css} />
      {children}
    </Tag>
  );
}
