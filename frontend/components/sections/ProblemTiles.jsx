import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';

const css = `
.problem-tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-radius:28px;overflow:hidden}
.problem-tiles a{display:flex;flex-direction:column;justify-content:space-between;min-height:210px;padding:26px;background:var(--tile);color:#fff;font-size:clamp(18px,1.55vw,22px);font-weight:600;line-height:1.22;transition:filter .18s}
.problem-tiles a:hover{filter:brightness(1.14)}
.problem-tiles a:focus-visible{outline-color:#fff;outline-offset:-6px}
.problem-tiles__icons{display:flex;align-items:center;justify-content:space-between}
.problem-tiles__icons svg:last-child{transition:transform .18s}
.problem-tiles a:hover svg:last-child{transform:translateX(4px)}
@media(max-width:960px){
.problem-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.problem-tiles a{display:grid;grid-template-columns:28px 1fr 20px;align-items:center;gap:16px;min-height:68px;padding:18px 20px}
.problem-tiles__icons{display:contents}
.problem-tiles__name{order:1}
.problem-tiles__icons svg:last-child{order:2}
}
@media(max-width:600px){.problem-tiles{grid-template-columns:minmax(0,1fr)}}
`;

export default function ProblemTiles() {
  return (
    <div className="problem-tiles">
      <Style id="problem-tiles" css={css} />
      {problems.map((problem) => (
        <Link
          key={problem.id}
          href={`/problems/${problem.slug}`}
          style={{ '--tile': problem.color }}
        >
          <span className="problem-tiles__icons">
            <Icon name={problem.icon} size={32} />
            <Icon name="arrow-right" size={22} />
          </span>
          <span className="problem-tiles__name">{problem.shortName}</span>
        </Link>
      ))}
    </div>
  );
}
