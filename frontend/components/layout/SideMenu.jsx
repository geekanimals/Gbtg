'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';

const css = `
.side-menu{position:sticky;top:calc(var(--header-height) + 24px);display:grid;gap:4px;align-self:start}
.side-menu__title{padding:0 16px 12px;font-size:21px;font-weight:600;color:var(--deep)}
.side-menu a{display:flex;align-items:center;gap:14px;min-height:46px;padding:10px 16px;border-radius:14px;font-size:15px;font-weight:500}
.side-menu a svg{flex:none;color:var(--mute)}
.side-menu a:hover{background:#e4ede7}
.side-menu a[aria-current=page]{background:var(--deep);color:#fff}
.side-menu a[aria-current=page] svg{color:#fff}
.side-menu hr{width:calc(100% - 32px);margin:10px 16px;border:0;border-top:1px solid var(--line)}
@media(max-width:960px){
.side-menu{position:static;display:flex;gap:8px;margin-inline:calc(-1*var(--side-space));padding:0 var(--side-space) 6px;overflow-x:auto;scrollbar-width:thin}
.side-menu__title,.side-menu hr{display:none}
.side-menu a{flex:none;gap:9px;min-height:44px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:14px;white-space:nowrap}
}
`;

// Left menu of the member area, City OS and admin. On phones it becomes a row you can swipe.
export default function SideMenu({ title, label, items }) {
  const pathname = usePathname();
  return (
    <nav className="side-menu" aria-label={label}>
      <Style id="side-menu" css={css} />
      <p className="side-menu__title">{title}</p>
      {items.map((item, index) => {
        const startsGroup = item.group && !items[index - 1]?.group;
        return (
          <SideMenuRow key={item.href + item.label} line={startsGroup}>
            <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              <Icon name={item.icon} size={20} />
              {item.label}
            </Link>
          </SideMenuRow>
        );
      })}
    </nav>
  );
}

function SideMenuRow({ line, children }) {
  return (
    <>
      {line && <hr />}
      {children}
    </>
  );
}
