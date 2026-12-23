import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';

const css = `
.group-tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
.group-tiles a{display:flex;flex-direction:column;justify-content:space-between;gap:24px;height:100%;min-height:150px;padding:24px;border-radius:var(--radius);background:var(--tile);color:#fff;font-size:18px;font-weight:600;line-height:1.3;transition:filter .18s}
.group-tiles a:hover{filter:brightness(1.14)}
@media(max-width:1100px){.group-tiles{gap:12px}.group-tiles a{padding:16px 14px;font-size:15px}}
@media(max-width:700px){.group-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.group-tiles{gap:12px}.group-tiles a{padding:18px;font-size:16px;min-height:130px}}
`;

export default function GroupTiles() {
  return (
    <ul className="group-tiles">
      <Style id="group-tiles" css={css} />
      {problems.map((problem) => (
        <li key={problem.id}>
          <Link href={`/groups/${problem.slug}`} style={{ '--tile': problem.color }}>
            <Icon name={problem.icon} size={30} />
            {problem.group}
          </Link>
        </li>
      ))}
    </ul>
  );
}
