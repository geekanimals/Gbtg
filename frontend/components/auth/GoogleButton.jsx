import Image from 'next/image';
import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';

const css = `
.google-button{display:grid;gap:22px}
.google-button .button{gap:12px;border-width:1px;color:var(--ink)}
.google-button p{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:14px;font-size:14px;color:var(--mute)}
.google-button p::before,.google-button p::after{content:"";border-top:1px solid var(--line)}
`;

// Opens the login at Google and comes back to the page in `next`. It also makes new accounts.
export default function GoogleButton({ next = '/dashboard', divider = 'or with email' }) {
  return (
    <div className="google-button">
      <Style id="google-button" css={css} />
      <Button href={`/api/auth/google?next=${encodeURIComponent(next)}`} variant="line" full>
        <Image src="/images/site/google.svg" alt="" width={20} height={20} unoptimized />
        Continue with Google
      </Button>
      <p>{divider}</p>
    </div>
  );
}
