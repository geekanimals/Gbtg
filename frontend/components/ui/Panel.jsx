import Style from './Style';
import TextLink from './TextLink';

const css = `
.panel{display:grid;gap:18px;align-content:start;padding:clamp(20px,2vw,28px);border-radius:var(--radius);background:var(--panel-bg,#fff);color:var(--panel-ink,inherit)}
.panel>*{min-width:0}
.panel__head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.panel__head h2{font-size:clamp(18px,1.5vw,21px);line-height:1.35;letter-spacing:-.01em}
`;

// White box used inside the member area, City OS and admin.
export default function Panel({
  title,
  linkLabel,
  linkHref,
  background,
  color,
  className = '',
  children,
}) {
  return (
    <section
      className={`panel ${className}`}
      style={{ '--panel-bg': background, '--panel-ink': color }}
    >
      <Style id="panel" css={css} />
      {title && (
        <div className="panel__head">
          <h2>{title}</h2>
          {linkHref && <TextLink href={linkHref}>{linkLabel}</TextLink>}
        </div>
      )}
      {children}
    </section>
  );
}
