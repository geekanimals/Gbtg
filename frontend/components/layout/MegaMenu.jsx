import Link from 'next/link';
import IconBadge from '@/components/ui/IconBadge';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';

const css = `
.mega-menu{position:absolute;top:100%;left:0;right:0;background:#fff;border-bottom:1px solid var(--line);box-shadow:0 24px 40px -24px rgba(18,61,42,.3)}
.mega-menu__inner{display:grid;grid-template-columns:230px minmax(0,1fr) 250px;gap:48px;align-items:start;max-width:calc(var(--page-width) + 2*var(--side-space));margin-inline:auto;padding:40px var(--side-space) 44px;max-height:calc(100vh - var(--header-height));overflow:auto}
.mega-menu__title{font-size:28px;font-weight:600;line-height:1.2;letter-spacing:-.02em}
.mega-menu__note{margin-top:10px;color:var(--mute)}
.mega-menu ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px}
.mega-menu li a{display:flex;align-items:center;gap:14px;padding:10px;border-radius:14px}
.mega-menu li a:hover{background:var(--soft)}
.mega-menu li b{display:block;font-weight:600;line-height:1.35}
.mega-menu li small{display:block;font-size:14px;color:var(--mute)}
`;

export default function MegaMenu({ item }) {
  return (
    <div className="mega-menu">
      <Style id="mega-menu" css={css} />
      <div className="mega-menu__inner">
        <div>
          <p className="mega-menu__title">{item.label}</p>
          <p className="mega-menu__note">{item.note}</p>
        </div>
        <ul>
          {item.links.map((link) => (
            <li key={link.label}>
              <Link href={link.href}>
                <IconBadge
                  name={link.icon}
                  size={44}
                  background={link.color}
                  color={link.color && '#fff'}
                />
                <span>
                  <b>{link.label}</b>
                  {link.note && <small>{link.note}</small>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Photo src={item.image} ratio="1/1" sizes="250px" />
      </div>
    </div>
  );
}
