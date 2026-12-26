import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';

const css = `
.mission-tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
.mission-tiles a{display:flex;flex-direction:column;gap:18px;height:100%;min-height:150px;padding:22px;border-radius:var(--radius);background:var(--tile);color:#fff;transition:filter .18s}
.mission-tiles a:hover{filter:brightness(1.14)}
.mission-tiles b{margin-top:auto;font-size:17px;font-weight:600;line-height:1.3}
@media(max-width:1180px){.mission-tiles{gap:12px}.mission-tiles a{padding:16px 14px}.mission-tiles b{font-size:15px}}
@media(max-width:700px){.mission-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.mission-tiles b{font-size:16px}}
@media(max-width:560px){.mission-tiles{gap:12px}.mission-tiles a{padding:18px;min-height:128px}}
@media(max-width:374px){.mission-tiles a{padding:16px 12px}.mission-tiles b{font-size:15px}}
`;

export default function MissionTiles() {
  return (
    <ul className="mission-tiles">
      <Style id="mission-tiles" css={css} />
      {problems.map((problem) => (
        <li key={problem.id}>
          <Link href={`/city-os/missions/${problem.slug}`} style={{ '--tile': problem.color }}>
            <Icon name={problem.icon} size={28} />
            <b>{problem.shortName}</b>
          </Link>
        </li>
      ))}
    </ul>
  );
}
