import SideMenu from './SideMenu';
import Style from '@/components/ui/Style';

const css = `
.app-shell{min-height:calc(100vh - var(--header-height));background:var(--soft)}
.app-shell__inner{display:grid;grid-template-columns:248px minmax(0,1fr);gap:40px;max-width:calc(var(--page-width) + 2*var(--side-space));margin-inline:auto;padding:40px var(--side-space) 96px}
.app-shell__content{display:grid;gap:26px;align-content:start;min-width:0}
.app-shell__content>*{min-width:0}
@media(max-width:960px){.app-shell__inner{grid-template-columns:minmax(0,1fr);gap:22px;padding-block:18px 56px}}
`;

// Page frame with the side menu, shared by the member area, City OS and admin.
export default function AppShell({ title, label, items, children }) {
  return (
    <div className="app-shell">
      <Style id="app-shell" css={css} />
      <div className="app-shell__inner">
        <SideMenu title={title} label={label} items={items} />
        <div className="app-shell__content">{children}</div>
      </div>
    </div>
  );
}
