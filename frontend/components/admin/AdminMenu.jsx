'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { useApi } from '@/lib/useApi';
import { useAdmin } from './AdminFrame';
import { adminMenu } from './adminMenuItems';

const css = `
.admin-menu{position:sticky;top:73px;display:grid;gap:26px;align-content:start;height:calc(100vh - 73px);padding:30px 18px;overflow-y:auto;border-right:1px solid var(--line);background:#fff}
.admin-menu h2{padding:0 14px 8px;font-size:13px;font-weight:500;color:var(--mute);letter-spacing:0}
.admin-menu ul{display:grid;gap:4px}
.admin-menu a{display:flex;align-items:center;gap:12px;min-height:44px;padding:9px 14px;border-radius:12px;font-size:15px;font-weight:500}
.admin-menu a svg{flex:none;color:var(--mute)}
.admin-menu a:hover{background:var(--soft)}
.admin-menu a[aria-current=page]{background:var(--mint);color:var(--green-strong)}
.admin-menu a[aria-current=page] svg{color:var(--green-strong)}
.admin-menu__count{margin-left:auto;min-width:26px;padding:2px 8px;border-radius:999px;background:var(--yellow);font-size:13px;font-weight:600;text-align:center;color:var(--ink)}
@media(max-width:960px){
.admin-menu{top:73px;z-index:15;display:flex;gap:8px;height:auto;padding:12px var(--side-space);overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);scrollbar-width:none}
.admin-menu h2{display:none}
.admin-menu ul{display:flex;gap:8px}
.admin-menu a{white-space:nowrap;background:var(--soft)}
}
`;

// The panel's menu, with the number of things that wait for the team.
export default function AdminMenu() {
  const { base, staff } = useAdmin();
  const pathname = usePathname();
  const menu = useRef(null);
  // Counted again on every page and after every change in a list.
  const { data: counts, reload } = useApi(`/admin/overview?page=${encodeURIComponent(pathname)}`);

  // On phones the row starts at the open page, not at the first one.
  useEffect(() => {
    const open = menu.current.querySelector('[aria-current]');
    if (open) menu.current.scrollLeft = open.offsetLeft - 20;
  }, [pathname]);

  useEffect(() => {
    window.addEventListener('admin-changed', reload);
    return () => window.removeEventListener('admin-changed', reload);
  }, [reload]);

  const isOpen = (href) =>
    pathname === base + href || (href !== '' && pathname.startsWith(`${base}${href}/`));

  return (
    <nav className="admin-menu" aria-label="Admin menu" ref={menu}>
      <Style id="admin-menu" css={css} />
      {adminMenu
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => staff.role === 'admin' || !item.adminOnly),
        }))
        .filter((group) => group.items.length > 0)
        .map((group) => (
          <div key={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={base + item.href}
                    aria-current={isOpen(item.href) ? 'page' : undefined}
                  >
                    <Icon name={item.icon} size={20} />
                    {item.label}
                    {counts?.[item.count] > 0 && (
                      <span className="admin-menu__count">{counts[item.count]}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </nav>
  );
}
