import IconBadge from './IconBadge';
import Style from './Style';

const css = `
.empty-state{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:14px;padding:clamp(32px,4vw,56px) 24px;border-radius:24px;background:var(--empty-bg,var(--soft));text-align:center}
@media(max-width:374px){.empty-state{padding-inline:16px}.empty-state .button{padding-inline:16px;font-size:15px}}
.empty-state p{max-width:520px;color:var(--mute)}
.empty-state__actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:6px}
`;

// Says plainly that there is nothing to show yet, and what to do next.
export default function EmptyState({ icon, title, text, background, children }) {
  return (
    <div className="empty-state" style={{ '--empty-bg': background }}>
      <Style id="empty-state" css={css} />
      <IconBadge name={icon} size={60} background="var(--green-strong)" color="#fff" />
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  );
}
