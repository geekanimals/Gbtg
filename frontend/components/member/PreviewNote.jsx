import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { hasBackend } from '@/lib/api';

const css = `
.preview-note{display:flex;gap:12px;padding:14px 18px;border-radius:14px;background:#fdf1cd;font-size:15px}
.preview-note svg{flex:none;margin-top:2px}
.preview-note a{font-weight:500;text-decoration:underline;text-underline-offset:3px}
`;

// Shown only while the website runs without its backend.
export default function PreviewNote() {
  if (hasBackend) return null;
  return (
    <p className="preview-note">
      <Style id="preview-note" css={css} />
      <Icon name="circle-alert" size={20} />
      <span>
        Member accounts are not open yet. This is how your space will look.{' '}
        <Link href="/signup">Join now</Link> and we will tell you when yours is ready.
      </span>
    </p>
  );
}
