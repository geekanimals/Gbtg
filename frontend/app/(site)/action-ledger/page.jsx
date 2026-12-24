import LedgerList from '@/components/sections/LedgerList';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';
import { getLedger, getPageHead } from '@/lib/content';
import { toRupees } from '@/lib/format';

export const metadata = {
  title: 'Action Ledger',
  description: 'Money given to Give Back To Gurugram and what it was used for.',
};

const css = `
.ledger-sums{display:grid;width:100%;gap:18px}
.ledger-sums div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 20px}
.ledger-sums dt{font-weight:500}
.ledger-sums dd{margin:0;font-weight:600}
.ledger-sums i{grid-column:1/-1;height:8px;border-radius:999px;background:linear-gradient(90deg,var(--bar) var(--part),var(--line) var(--part))}
`;

const total = (entries) => entries.reduce((sum, entry) => sum + entry.amount, 0);

// [["Residents", 500], ...] with the biggest first
function sumBy(entries, nameOf) {
  const sums = {};
  entries.forEach((entry) => {
    const name = nameOf(entry);
    sums[name] = (sums[name] || 0) + entry.amount;
  });
  return Object.entries(sums).sort((a, b) => b[1] - a[1]);
}

function Sums({ sums, color }) {
  const biggest = sums[0]?.[1];
  if (!biggest) return <p className="muted">Nothing yet.</p>;
  return (
    <dl className="ledger-sums">
      {sums.map(([name, amount]) => (
        <div key={name} style={{ '--bar': color, '--part': `${(amount / biggest) * 100}%` }}>
          <dt>{name}</dt>
          <dd>{toRupees(amount)}</dd>
          <i aria-hidden="true" />
        </div>
      ))}
    </dl>
  );
}

export default async function LedgerPage() {
  const [head, entries] = await Promise.all([getPageHead('action-ledger'), getLedger()]);
  const received = entries.filter((entry) => entry.direction === 'in');
  const used = entries.filter((entry) => entry.direction === 'out');

  return (
    <>
      <Style id="ledger-page" layer="page" css={css} />
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Action Ledger' }]}
        title={head.title}
        text={head.text}
      />
      {entries.length === 0 ? (
        <Section flush>
          <EmptyState
            icon="coins"
            title="The first entry is still to come"
            text="Every contribution and every bill will be listed here, with the date and the amount."
          >
            <Button href="/donate">Donate</Button>
          </EmptyState>
        </Section>
      ) : (
        <>
          <Section flush>
            <div className="grid-3">
              <Stat card value={toRupees(total(received))} label="received" />
              <Stat card value={toRupees(total(used))} label="used" color="var(--united)" />
              <Stat card value={toRupees(total(received) - total(used))} label="still to use" />
            </div>
          </Section>
          <Section background="var(--soft)">
            <div className="split split--top">
              <div className="stack">
                <h2>Who gave</h2>
                <Sums
                  sums={sumBy(received, (entry) => entry.source || 'Others')}
                  color="var(--green)"
                />
              </div>
              <div className="stack">
                <h2>Where it went</h2>
                <Sums
                  sums={sumBy(used, (entry) => problemById[entry.problem]?.name || 'All problems')}
                  color="var(--united)"
                />
              </div>
            </div>
          </Section>
          <Section>
            <SectionHead title="Every entry" linkLabel="Donate" linkHref="/donate" />
            <LedgerList entries={entries} />
          </Section>
        </>
      )}
    </>
  );
}
