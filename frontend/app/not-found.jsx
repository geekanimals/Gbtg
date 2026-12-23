import SiteFooter from '@/components/layout/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';
import Button from '@/components/ui/Button';
import IconBadge from '@/components/ui/IconBadge';
import Style from '@/components/ui/Style';

export const metadata = { title: 'Page not found' };

const css = `
.not-found{display:grid;justify-items:center;gap:20px;padding:clamp(80px,11vw,160px) 20px;text-align:center}
.not-found h1{max-width:760px;font-size:clamp(32px,4.4vw,56px)}
`;

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found">
        <Style id="not-found" layer="page" css={css} />
        <IconBadge name="map-pin" size={88} background="var(--yellow)" color="var(--ink)" />
        <h1>This road does not go anywhere.</h1>
        <p className="muted">The page has moved or never existed. Let’s get you back.</p>
        <Button href="/">Go home</Button>
      </main>
      <SiteFooter />
    </>
  );
}
