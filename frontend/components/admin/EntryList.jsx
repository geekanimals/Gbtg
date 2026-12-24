'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import IconButton from '@/components/ui/IconButton';
import Style from '@/components/ui/Style';

const css = `
.entry-list{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.entry-list__item{border:1px solid var(--line);border-radius:14px;background:#fff}
.entry-list__item[data-error=true]{border-color:var(--red)}
.entry-list__head{display:flex;align-items:center;gap:4px;padding:6px 8px 6px 6px}
.entry-list__open{display:flex;flex:1;min-width:0;align-items:center;gap:12px;min-height:44px;padding:6px 10px;border-radius:10px;text-align:left;cursor:pointer}
.entry-list__open:hover{background:var(--soft)}
.entry-list__open svg{flex:none;color:var(--mute);transition:transform .18s}
.entry-list__open[aria-expanded=true] svg{transform:rotate(90deg)}
.entry-list__open span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.entry-list__open small{flex:none;font-size:13px;color:var(--mute)}
.entry-list__body{padding:20px;border-top:1px solid var(--line)}
.entry-list__empty{color:var(--mute);font-size:15px}
@media(max-width:560px){.entry-list__open small{display:none}.entry-list__body{padding:16px}}
`;

// A list whose entries are closed lines; one is open at a time. They can be moved and removed.
// toTitle(item): { title, kind }. children(item, change): the inputs of an open entry.
// adds: the buttons below, [{ label, make }]
export default function EntryList({ items, toTitle, adds, onChange, children }) {
  const [open, setOpen] = useState(-1);

  const move = (from, to) => {
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
    if (open === from) setOpen(to);
    else if (open === to) setOpen(from);
  };
  const remove = (index) => {
    onChange(items.filter((_, other) => other !== index));
    setOpen(-1);
  };

  return (
    <div className="entry-list">
      <Style id="entry-list" css={css} />
      {items.length === 0 && <p className="entry-list__empty">Nothing here yet.</p>}
      {items.map((item, index) => {
        const { title, kind } = toTitle(item);
        const isOpen = open === index;
        return (
          // The order is the only identity an entry has.
          <div className="entry-list__item" key={index}>
            <div className="entry-list__head">
              <button
                type="button"
                className="entry-list__open"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <Icon name="chevron-right" size={18} />
                <span>{title || 'New entry'}</span>
                {kind && <small>{kind}</small>}
              </button>
              <IconButton
                name="arrow-up"
                label="Move up"
                disabled={index === 0}
                onClick={() => move(index, index - 1)}
              />
              <IconButton
                name="arrow-down"
                label="Move down"
                disabled={index === items.length - 1}
                onClick={() => move(index, index + 1)}
              />
              <IconButton name="trash" label="Remove" onClick={() => remove(index)} />
            </div>
            {isOpen && (
              <div className="entry-list__body">
                {children(item, (changed) =>
                  onChange(items.map((old, other) => (other === index ? changed : old))),
                )}
              </div>
            )}
          </div>
        );
      })}
      <div className="actions">
        {adds.map((add) => (
          <Button
            key={add.label}
            variant="line"
            small
            icon="plus"
            onClick={() => {
              onChange([...items, add.make()]);
              setOpen(items.length);
            }}
          >
            {add.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
