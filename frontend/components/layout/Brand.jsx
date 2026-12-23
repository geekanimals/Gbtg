import Image from 'next/image';
import Link from 'next/link';
import Style from '@/components/ui/Style';

const css = `
.brand{display:inline-flex;align-items:center;gap:12px;font-weight:600;line-height:1.2;color:var(--deep)}
.brand img{width:56px;height:56px}
.brand--light{color:#fff;font-size:20px}
@media(max-width:760px){.brand:not(.brand--light){font-size:14px}.brand:not(.brand--light) img{width:46px;height:46px}}
`;

export default function Brand({ light = false }) {
  return (
    <Link className={`brand${light ? ' brand--light' : ''}`} href="/">
      <Style id="brand" css={css} />
      <Image src="/logo.webp" alt="" width={112} height={112} />
      <span>
        Give Back To
        <br />
        Gurugram
      </span>
    </Link>
  );
}
