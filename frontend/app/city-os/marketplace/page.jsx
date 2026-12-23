import Link from 'next/link';
import ProjectCard from '@/components/city-os/ProjectCard';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { waysToJoin } from '@/data/cityOs';
import { problems } from '@/data/problems';

export const metadata = { title: 'Project Marketplace' };

const css = `
.ways{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:16px}
.ways a{display:flex;align-items:center;gap:16px;height:100%;padding:20px 22px;border:1px solid var(--line);border-radius:16px;background:#fff}
.ways a:hover{border-color:var(--green-strong);background:var(--mint)}
.ways svg{flex:none;color:var(--green)}
.ways b{display:block;font-size:18px;font-weight:600}
.ways span span{display:block;font-size:14px;line-height:1.4;color:var(--mute)}
`;

export default function MarketplacePage() {
  const projects = problems.filter((problem) => problem.proposal);
  return (
    <>
      <Style id="marketplace" layer="page" css={css} />
      <AppTitle title="Project Marketplace" text="Find a project that needs what you have." />
      <ul className="ways">
        {waysToJoin.map((way) => (
          <li key={way.title}>
            <Link href={way.href}>
              <Icon name={way.icon} size={28} />
              <span>
                <b>{way.title}</b>
                <span>{way.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 style={{ fontSize: 'clamp(22px, 2vw, 26px)' }}>
        {projects.length} city proposals looking for partners
      </h2>
      <div className="grid-3">
        {projects.map((problem) => (
          <ProjectCard key={problem.id} problem={problem} />
        ))}
      </div>
      <Panel title="Have a local project in mind?">
        <p className="muted">
          Neighbourhood projects are listed here after a visit, a budget and an owner are agreed.
        </p>
        <div className="actions">
          <Button href="/register-neighbourhood">Register your neighbourhood</Button>
        </div>
      </Panel>
    </>
  );
}
