import Style from './Style';
import TextLink from './TextLink';

const css = `
.section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px 48px;flex-wrap:wrap}
.section-head__text{display:grid;gap:14px;max-width:780px}
.section-head__note{color:var(--head-note,var(--mute))}
.section-head--on-dark{--head-note:rgba(255,255,255,.86)}
`;

export default function SectionHead({ title, note, linkLabel, linkHref, onDark = false }) {
  return (
    <div className={`section-head${onDark ? ' section-head--on-dark' : ''}`}>
      <Style id="section-head" css={css} />
      <div className="section-head__text">
        <h2>{title}</h2>
        {note && <p className="section-head__note">{note}</p>}
      </div>
      {linkHref && <TextLink href={linkHref}>{linkLabel}</TextLink>}
    </div>
  );
}
