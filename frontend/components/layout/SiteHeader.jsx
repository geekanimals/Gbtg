'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useMember } from '@/components/member/MemberProvider';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { mainMenu } from '@/data/navigation';
import Brand from './Brand';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';

const css = `
.site-header{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid var(--line)}
.site-header__bar{display:flex;align-items:center;justify-content:space-between;gap:20px;max-width:calc(var(--page-width) + 2*var(--side-space));margin-inline:auto;padding:16px var(--side-space)}
.site-header__menu>ul{display:flex;gap:clamp(4px,.8vw,14px)}
.site-header__item{display:flex;align-items:center}
.site-header__item>a{padding:10px 2px 10px 8px;font-size:15px;font-weight:500;white-space:nowrap}
.site-header__item>a:hover{color:var(--green-strong)}
.site-header__item>button{display:flex;padding:10px 6px 10px 2px;cursor:pointer;color:var(--mute)}
.site-header__item>button svg{transition:transform .18s}
.site-header__item[data-open=true]>a{color:var(--green-strong)}
.site-header__item[data-open=true]>button svg{transform:rotate(180deg)}
.site-header__actions{display:flex;align-items:center;gap:10px}
.site-header__actions .button{white-space:nowrap}
.site-header__login{padding:10px 12px;font-size:15px;font-weight:500}
.site-header__login:hover{color:var(--green-strong)}
.site-header__toggle{display:none;width:46px;height:46px;align-items:center;justify-content:center;cursor:pointer}
.site-header__join-rest{margin-left:-5px}
@media(max-width:1399px){.site-header__join-rest{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media(max-width:1219px){.site-header__menu,.site-header__login{display:none}.site-header__toggle{display:flex}.site-header__bar{padding-block:12px}}
@media(max-width:400px){.site-header__bar{gap:8px}.site-header__actions{gap:4px}.site-header__actions .button{gap:6px;padding-inline:14px}}
@media(max-width:359px){.site-header__actions .button svg{display:none}}
`;

export default function SiteHeader() {
  const { user } = useMember();
  const [openPanel, setOpenPanel] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPanel(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // The page behind the open mobile menu should not scroll.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeAfterLink = (event) => {
    if (event.target.closest('a')) {
      setOpenPanel(null);
      setMobileOpen(false);
    }
  };

  return (
    <header
      className="site-header"
      onClick={closeAfterLink}
      onMouseLeave={() => setOpenPanel(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenPanel(null);
      }}
    >
      <Style id="site-header" css={css} />
      <div className="site-header__bar">
        <Brand />

        <nav className="site-header__menu" aria-label="Main menu">
          <ul>
            {mainMenu.map((item) => {
              const isOpen = openPanel === item.label;
              return (
                <li
                  key={item.label}
                  className="site-header__item"
                  data-open={isOpen}
                  onMouseEnter={() => setOpenPanel(item.label)}
                >
                  <Link href={item.href}>{item.label}</Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Show the ${item.label} menu`}
                    onClick={() => setOpenPanel(isOpen ? null : item.label)}
                  >
                    <Icon name="chevron-down" size={16} />
                  </button>
                  {isOpen && <MegaMenu item={item} />}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          {user ? (
            <Button href="/dashboard" small icon="user">
              My GBTG
            </Button>
          ) : (
            <>
              <Link className="site-header__login" href="/login">
                Log in
              </Link>
              <Button href="/signup" small>
                Join<span className="site-header__join-rest">the movement</span>
              </Button>
            </>
          )}
          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? 'x' : 'menu'} size={26} />
          </button>
        </div>
      </div>
      {mobileOpen && <MobileMenu />}
    </header>
  );
}
