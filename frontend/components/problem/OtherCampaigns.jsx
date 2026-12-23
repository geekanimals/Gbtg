import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';

const css = `
.other-campaigns{display:grid;gap:24px}
.other-campaigns ul{display:flex;flex-wrap:wrap;gap:12px}
.other-campaigns a{display:flex;align-items:center;gap:10px;min-height:50px;padding:12px 20px;border-radius:999px;background:var(--pill);color:#fff;font-size:15px;font-weight:500}
.other-campaigns a:hover{filter:brightness(1.14)}
`;

export default function OtherCampaigns({ currentId }) {
  return (
    <div className="other-campaigns">
      <Style id="other-campaigns" css={css} />
      <h3>Other campaigns</h3>
      <ul>
        {problems
          .filter((problem) => problem.id !== currentId)
          .map((problem) => (
            <li key={problem.id}>
              <Link href={`/problems/${problem.slug}`} style={{ '--pill': problem.color }}>
                <Icon name={problem.icon} size={18} />
                {problem.shortName}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
