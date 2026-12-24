'use client';

import { useId, useState } from 'react';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Icon from '@/components/ui/Icon';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';

const css = `
.admin-list{border:1px solid var(--line);border-radius:18px;background:#fff;overflow:hidden}
.admin-list>li{border-top:1px solid var(--line)}
.admin-list>li:first-child{border-top:0}
.admin-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:18px;width:100%;padding:18px 24px;text-align:left}
button.admin-row{cursor:pointer}
button.admin-row:hover{background:var(--soft)}
button.admin-row[aria-expanded=true]{background:var(--soft)}
.admin-row__text b{display:block;font-weight:500;line-height:1.45;overflow-wrap:anywhere}
.admin-row__text span{display:block;font-size:14px;line-height:1.5;color:var(--mute);overflow-wrap:anywhere}
.admin-row__end{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:10px}
.admin-row>svg{color:var(--mute);transition:transform .18s}
.admin-row[aria-expanded=true]>svg{transform:rotate(180deg)}
.admin-row__more{display:grid;gap:24px;padding:24px;border-top:1px solid var(--line)}
.admin-row__stack{display:grid;gap:24px}
.admin-row__more .actions{align-items:center}
.admin-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:18px 28px}
.admin-facts dt{font-size:14px;color:var(--mute)}
.admin-facts dd{margin:0;white-space:pre-line;overflow-wrap:anywhere}
.admin-facts .admin-facts__wide{grid-column:1/-1}
.admin-note{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:end}
.admin-note .button{min-height:52px}
@media(max-width:560px){.admin-note{grid-template-columns:minmax(0,1fr)}}
@media(max-width:640px){.admin-row{grid-template-columns:minmax(0,1fr) auto;gap:10px 14px;padding:16px 18px}.admin-row__end{grid-row:2;grid-column:1/-1;justify-content:flex-start}.admin-row__end:empty{display:none}.admin-row__more{padding:18px}}
`;

function Row({ row, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const inside = (
    <>
      <span className="admin-row__text">
        <b>{row.title}</b>
        {row.text && <span>{row.text}</span>}
      </span>
      <span className="admin-row__end">{row.end}</span>
    </>
  );
  if (!children) return <div className="admin-row">{inside}</div>;
  return (
    <>
      <button
        type="button"
        className="admin-row"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen(!isOpen)}
      >
        {inside}
        <Icon name="chevron-down" size={20} />
      </button>
      {isOpen && (
        <div className="admin-row__more" id={id}>
          {children}
        </div>
      )}
    </>
  );
}

// Every list of the admin panel looks the same: one line for each entry, which opens to show the
// rest. It also shows loading, errors, "nothing here" and "show more".
// pages: the answer of usePages(). toRow(item): { title, text, end }.
// renderMore(item): what is inside an open line. Leave it out when there is nothing more.
export default function AdminList({ pages, message, empty, toRow, renderMore }) {
  const { items, error, hasMore, isLoading, loadMore, reload } = pages;
  return (
    <>
      <Style id="admin-list" css={css} />
      {message && <Notice tone={message.tone}>{message.text}</Notice>}
      {(!items || error) && <Loading error={error} onRetry={reload} />}
      {items?.length === 0 && <EmptyState background="#fff" {...empty} />}
      {items?.length > 0 && (
        <ul className="admin-list">
          {items.map((item) => (
            <li key={item.id}>
              <Row row={toRow(item)}>{renderMore?.(item)}</Row>
            </li>
          ))}
        </ul>
      )}
      {hasMore && (
        <div className="actions">
          <Button variant="line" small onClick={loadMore} disabled={isLoading}>
            {isLoading ? 'Loading…' : 'Show more'}
          </Button>
        </div>
      )}
    </>
  );
}

// Labels with their values. facts: [{ label, value, isWide }]; empty ones are left out.
export function Facts({ facts }) {
  return (
    <dl className="admin-facts">
      {facts
        .filter((fact) => fact.value)
        .map((fact) => (
          <div
            key={fact.label + fact.value}
            className={
              fact.isWide || String(fact.value).length > 80 ? 'admin-facts__wide' : undefined
            }
          >
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
    </dl>
  );
}
