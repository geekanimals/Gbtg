import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';

const css = `
.join-band .section__inner{display:flex;align-items:center;justify-content:space-between;gap:28px 64px;flex-wrap:wrap}
.join-band__text{display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:14px;max-width:680px}
`;

// Green band that closes most pages. Pass children to replace the two default buttons.
export default function JoinBand({
  title = 'Pick one problem. Give one hour.',
  text = 'You do not need to be an expert. Choose what bothers you most and we will show you a first step nearby.',
  children,
}) {
  return (
    <Section background="var(--green-strong)" color="#fff" className="join-band">
      <Style id="join-band" css={css} />
      <div className="join-band__text">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
      </div>
      <div className="actions">
        {children || (
          <>
            <Button href="/signup" variant="yellow">
              Join the movement
            </Button>
            <Button href="/partners" variant="ghost">
              Partner with us
            </Button>
          </>
        )}
      </div>
    </Section>
  );
}
