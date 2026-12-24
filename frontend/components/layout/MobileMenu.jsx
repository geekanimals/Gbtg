import Link from 'next/link';
import { useMember } from '@/components/member/MemberProvider';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import IconBadge from '@/components/ui/IconBadge';
import Style from '@/components/ui/Style';
import { mainMenu } from '@/data/navigation';

const css = `
.mobile-menu{position:absolute;top:100%;left:0;right:0;height:calc(100dvh - 81px);overflow:auto;padding:8px 20px 40px;background:#fff}
@media(max-width:760px){.mobile-menu{height:calc(100dvh - 71px)}}
.mobile-menu details{border-bottom:1px solid var(--line)}
.mobile-menu summary{display:flex;align-items:center;justify-content:space-between;padding:18px 0;font-size:21px;font-weight:600;cursor:pointer;list-style:none}
.mobile-menu summary::-webkit-details-marker{display:none}
.mobile-menu summary svg{color:var(--mute);transition:transform .18s}
.mobile-menu details[open] summary{color:var(--green-strong)}
.mobile-menu details[open] summary svg{transform:rotate(180deg)}
.mobile-menu ul{padding-bottom:16px}
.mobile-menu li a{display:flex;align-items:center;gap:14px;min-height:50px;padding:6px 0;font-weight:500}
.mobile-menu__actions{display:grid;gap:12px;padding-top:24px}
`;

export default function MobileMenu() {
  const { user } = useMember();
  return (
    <nav className="mobile-menu" aria-label="Main menu">
      <Style id="mobile-menu" css={css} />
      {mainMenu.map((item) => (
        <details key={item.label} name="mobile-menu">
          <summary>
            {item.label}
            <Icon name="chevron-down" size={22} />
          </summary>
          <ul>
            {item.links.map((link) => (
              <li key={link.label}>
                <Link href={link.href}>
                  <IconBadge
                    name={link.icon}
                    size={38}
                    background={link.color}
                    color={link.color && '#fff'}
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
      <div className="mobile-menu__actions">
        {user ? (
          <Button href="/dashboard" full>
            My GBTG
          </Button>
        ) : (
          <>
            <Button href="/signup" full>
              Join the movement
            </Button>
            <Button href="/login" variant="line" full>
              Log in
            </Button>
          </>
        )}
      </div>
    </nav>
  );
}
