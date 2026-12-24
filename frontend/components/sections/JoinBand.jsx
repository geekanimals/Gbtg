import JoinButton from '@/components/member/JoinButton';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';
import { getSite } from '@/lib/content';

const css = `
.join-band .section__inner{display:flex;align-items:center;justify-content:space-between;gap:28px 64px;flex-wrap:wrap}
.join-band__text{display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:14px;max-width:680px}
`;

// Green band that closes most pages. Pass children to replace the two default buttons.
export default async function JoinBand({ title, text, children }) {
  const site = await getSite();
  return (
    <Section background="var(--green-strong)" color="#fff" className="join-band">
      <Style id="join-band" css={css} />
      <div className="join-band__text">
        <h2>{title || site.joinTitle}</h2>
        <p className="lead">{text || site.joinText}</p>
      </div>
      <div className="actions">
        {children || (
          <>
            <JoinButton variant="yellow">Join the movement</JoinButton>
            <Button href="/partners" variant="ghost">
              Partner with us
            </Button>
          </>
        )}
      </div>
    </Section>
  );
}
