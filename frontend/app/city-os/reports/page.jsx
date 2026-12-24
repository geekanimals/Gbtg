import ReportList from '@/components/city-os/ReportList';
import TrendBars from '@/components/city-os/TrendBars';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Icon from '@/components/ui/Icon';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { problemById, problems } from '@/data/problems';
import { getCityOsPage, getReports } from '@/lib/content';

export const metadata = { title: 'Impact Reports' };

const css = `
.report-files{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px}
.report-files a{display:flex;align-items:center;gap:14px;height:100%;padding:18px;border-radius:14px;background:var(--mint);font-weight:500}
.report-files a:hover{background:#dfeee5}
.report-files svg{flex:none;color:var(--file)}
.report-files svg:last-child{margin-left:auto;color:var(--mute)}
`;

export default async function ReportsPage() {
  const [reports, { trends }] = await Promise.all([getReports(), getCityOsPage()]);
  return (
    <>
      <Style id="reports" layer="page" css={css} />
      <AppTitle title="Impact Reports" text="What the city put in, and what changed." />
      <Panel title="Where the city started">
        <p className="muted">
          Figures reported before the missions began. Later reports will be compared with these.
        </p>
        <div className="grid-3">
          {trends.map((trend) => (
            <TrendBars key={trend.title} trend={trend} color={problemById[trend.problem].color} />
          ))}
        </div>
      </Panel>
      <Panel title="Results">
        {reports.length > 0 ? (
          <ReportList reports={reports} />
        ) : (
          <EmptyState
            icon="file-text"
            title="No impact report yet"
            text="The first one comes after the first mission finishes its 90 days and the results are checked on site."
          >
            <Button href="/city-os/missions" variant="line">
              See the missions
            </Button>
          </EmptyState>
        )}
      </Panel>
      <Panel title="The 2025 proposals">
        <ul className="report-files">
          {problems
            .filter((problem) => problem.proposal)
            .map((problem) => (
              <li key={problem.id}>
                <a
                  href={problem.proposal}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--file': problem.color }}
                >
                  <Icon name="file-text" />
                  {problem.name} (PDF)
                  <Icon name="download" size={18} />
                </a>
              </li>
            ))}
        </ul>
      </Panel>
    </>
  );
}
