'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import EmptyState from '@/components/ui/EmptyState';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';
import { toDate, toRupees } from '@/lib/format';

const css = `
.ledger-list li{display:grid;grid-template-columns:120px minmax(0,1fr) auto;gap:8px 24px;padding:20px 0;border-top:1px solid var(--line)}
.ledger-list li:last-child{border-bottom:1px solid var(--line)}
.ledger-list time{color:var(--mute);font-size:15px}
.ledger-list b{font-weight:500}
.ledger-list small{display:block;font-size:14px;color:var(--mute)}
.ledger-list__amount{font-weight:600;text-align:right;white-space:nowrap}
.ledger-list li[data-direction=in] .ledger-list__amount{color:var(--green-strong)}
.ledger-list a{display:block;font-size:14px;font-weight:500;color:var(--green-strong);text-decoration:underline;text-underline-offset:3px}
@media(max-width:640px){.ledger-list li{grid-template-columns:minmax(0,1fr) auto}.ledger-list time{grid-column:1/-1}}
`;

const views = [
  { value: '', label: 'Everything' },
  { value: 'in', label: 'Received' },
  { value: 'out', label: 'Used' },
];
const PAGE = 50;

// Every rupee received and used, newest first.
export default function LedgerList({ entries }) {
  const [view, setView] = useState('');
  const [count, setCount] = useState(PAGE);
  const found = entries.filter((entry) => !view || entry.direction === view);
  return (
    <>
      <Style id="ledger-list" css={css} />
      <Chips label="Show" options={views} value={view} onChange={setView} />
      {found.length === 0 && (
        <EmptyState icon="coins" title="Nothing recorded here yet">
          <Button href="/donate">Donate</Button>
        </EmptyState>
      )}
      <ul className="ledger-list">
        {found.slice(0, count).map((entry) => (
          <li key={entry.slug} data-direction={entry.direction}>
            <time dateTime={entry.date}>{toDate(entry.date)}</time>
            <span>
              <b>{entry.title}</b>
              <small>
                {[
                  entry.direction === 'in' && entry.source,
                  problemById[entry.problem]?.name,
                  entry.note,
                ]
                  .filter(Boolean)
                  .join('. ')}
              </small>
            </span>
            <span className="ledger-list__amount">
              {entry.direction === 'in' ? '+' : '−'} {toRupees(entry.amount)}
              {entry.bill && (
                <a href={entry.bill} target="_blank" rel="noopener noreferrer">
                  Bill
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>
      {found.length > count && (
        <div className="actions">
          <Button variant="line" onClick={() => setCount(count + PAGE)}>
            Show older ones
          </Button>
        </div>
      )}
    </>
  );
}
