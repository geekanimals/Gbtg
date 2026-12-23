import Style from './Style';

const css = `
.section{padding-block:var(--section-space);background:var(--section-bg,transparent);color:var(--section-ink,inherit);scroll-margin-top:96px}
.section--flush{padding-top:0}
.section--tight{padding-block:clamp(36px,4vw,56px)}
.section__inner{display:grid;gap:clamp(32px,3.6vw,48px)}
.section__inner>*{min-width:0}
`;

// Full-width band with the standard side margins and vertical space.
export default function Section({
  background,
  color,
  flush = false,
  tight = false,
  className = '',
  children,
  ...rest
}) {
  return (
    <section
      className={`section${flush ? ' section--flush' : ''}${tight ? ' section--tight' : ''} ${className}`}
      style={{ '--section-bg': background, '--section-ink': color }}
      {...rest}
    >
      <Style id="section" css={css} />
      <div className="container section__inner">{children}</div>
    </section>
  );
}
