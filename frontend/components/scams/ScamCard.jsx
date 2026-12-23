import Link from 'next/link';
import Style from '@/components/ui/Style';

const css = `
.scam-card{display:flex;flex-direction:column;gap:10px;height:100%;padding:24px;border:1px solid var(--line);border-radius:var(--radius);background:#fff;transition:border-color .18s}
.scam-card:hover{border-color:var(--cyber)}
.scam-card:hover h3{text-decoration:underline;text-underline-offset:4px}
.scam-card__group{font-size:14px;font-weight:500;color:var(--cyber)}
.scam-card h3{font-size:20px}
.scam-card p:last-child{color:var(--mute)}
`;

export default function ScamCard({ scam }) {
  return (
    <Link className="scam-card" href={`/scams/${scam.slug}`}>
      <Style id="scam-card" css={css} />
      <p className="scam-card__group">{scam.group}</p>
      <h3>{scam.name}</h3>
      <p>{scam.text}</p>
    </Link>
  );
}
