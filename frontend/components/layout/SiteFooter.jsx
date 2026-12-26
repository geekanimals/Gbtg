import Link from 'next/link';
import NewsletterForm from '@/components/forms/NewsletterForm';
import Style from '@/components/ui/Style';
import { footerMenu } from '@/data/navigation';
import Brand from './Brand';
import { getSite } from '@/lib/content';

const css = `
.site-footer{background:var(--deep);color:#fff;padding-block:clamp(56px,6vw,80px) 28px}
.site-footer__top{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:clamp(40px,5vw,72px)}
.site-footer__about{display:grid;gap:18px;align-content:start}
.site-footer__about>*{min-width:0}
.site-footer__soft{color:rgba(255,255,255,.8);font-size:15px}
.site-footer__menus{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:32px}
@media(min-width:801px){.site-footer__menus{grid-template-columns:repeat(3,minmax(0,1fr)) 265px;gap:20px}}
@media(min-width:1140px){.site-footer__menus{grid-template-columns:repeat(3,minmax(0,1fr)) 265px;gap:32px}}
.site-footer__menus h2{font-size:15px;letter-spacing:0;line-height:1.5;margin-bottom:10px}
.site-footer__menus a{display:block;padding:6px 0;font-size:15px;color:rgba(255,255,255,.8);overflow-wrap:anywhere}
.site-footer a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.site-footer__end{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:clamp(40px,5vw,64px);padding-top:26px;border-top:1px solid rgba(255,255,255,.2);font-size:14px;color:rgba(255,255,255,.76)}
.site-footer__end nav{display:flex;gap:24px}
@media(max-width:1139px){.site-footer__top{grid-template-columns:minmax(0,1fr)}}
@media(max-width:800px){.site-footer__menus{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 20px}.site-footer__menus div:last-child{grid-column:1/-1}}
`;

export default async function SiteFooter() {
  const site = await getSite();
  return (
    <footer className="site-footer">
      <Style id="site-footer" css={css} />
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__about">
            <Brand light />
            <p className="site-footer__soft">{site.footerText}</p>
            <NewsletterForm title="Get The Gurugram Monthly by email" />
          </div>

          <nav className="site-footer__menus" aria-label="Footer menu">
            {footerMenu.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                {group.links.map((link) => (
                  <Link key={link.label} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
            <div>
              <h2>Connect</h2>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneLink}>{site.phone}</a>
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="site-footer__end">
          <p>
            © {new Date().getFullYear()} {site.owner}
          </p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
