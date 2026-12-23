import Style from './Style';

const css = `
.tag{display:inline-flex;align-items:center;gap:6px;width:fit-content;padding:5px 12px;border:1px solid currentColor;border-radius:999px;font-size:13px;font-weight:500;line-height:1.4;color:var(--tag-color,var(--green-strong));white-space:nowrap}
`;

export default function Tag({ color, children }) {
  return (
    <span className="tag" style={{ '--tag-color': color }}>
      <Style id="tag" css={css} />
      {children}
    </span>
  );
}
