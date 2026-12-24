import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { toDate } from '@/lib/format';

const css = `
.report-list{display:grid;gap:14px}
.report-list li{display:grid;justify-items:start;gap:12px;padding:22px;border-radius:14px;background:var(--mint)}
.report-list h3{font-size:19px}
`;

export default function ReportList({ reports }) {
  return (
    <ul className="report-list">
      <Style id="report-list" css={css} />
      {reports.map((report) => (
        <li key={report.slug}>
          <Tag color={problemById[report.problem].color}>
            {problemById[report.problem].shortName}
          </Tag>
          <h3>{report.title}</h3>
          <p className="muted">{toDate(report.date)}</p>
          <p>{report.summary}</p>
          {report.file && (
            <Button href={report.file} variant="line" icon="download" small target="_blank">
              Report (PDF)
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}
