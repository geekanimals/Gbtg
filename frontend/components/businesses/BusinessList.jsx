'use client';

import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import EmptyState from '@/components/ui/EmptyState';
import Photo from '@/components/ui/Photo';
import SearchBox from '@/components/ui/SearchBox';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';

const css = `
.business-list__tools{display:grid;gap:18px}
.business-card{display:grid;grid-template-rows:auto 1fr;height:100%;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}
.business-card:hover h2{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.business-card__text{display:grid;gap:12px;align-content:start;padding:clamp(20px,2vw,28px)}
.business-card h2{font-size:clamp(19px,1.7vw,24px);line-height:1.28;letter-spacing:-.012em}
.business-card p{color:var(--mute)}
.business-card__tags{display:flex;flex-wrap:wrap;gap:8px}
.business-card__offer{padding:12px 16px;border-radius:12px;background:var(--mint);font-size:15px;font-weight:500;color:var(--ink)!important}
`;

export default function BusinessList({ businesses }) {
  const [kind, setKind] = useState('');
  const [text, setText] = useState('');
  const kinds = [...new Set(businesses.map((business) => business.kind))].sort();
  const words = text.trim().toLowerCase();
  const found = businesses.filter(
    (business) =>
      (!kind || business.kind === kind) &&
      (!words ||
        `${business.name} ${business.area} ${business.summary}`.toLowerCase().includes(words)),
  );

  if (businesses.length === 0) {
    return (
      <EmptyState
        icon="store"
        title="The first businesses are still to come"
        text="Do you run one in Gurugram? Apply below, it takes two minutes."
      >
        <Button href="#apply">Apply for a listing</Button>
      </EmptyState>
    );
  }
  return (
    <>
      <Style id="business-list" css={css} />
      <div className="business-list__tools">
        <SearchBox
          label="Search businesses"
          placeholder="Search by name or area"
          value={text}
          onChange={setText}
        />
        <Chips
          label="Kind"
          options={[
            { value: '', label: 'All' },
            ...kinds.map((value) => ({ value, label: value })),
          ]}
          value={kind}
          onChange={setKind}
        />
      </div>
      {found.length === 0 && <EmptyState icon="search" title="Nothing found" />}
      <div className="grid-3">
        {found.map((business) => (
          <Link className="business-card" href={`/businesses/${business.slug}`} key={business.slug}>
            <Photo
              src={business.photo}
              ratio="16/10"
              squareCorners
              sizes="(max-width: 760px) 100vw, 440px"
            />
            <div className="business-card__text">
              <div className="business-card__tags">
                <Tag>{business.kind}</Tag>
                {business.promoted && <Tag color="var(--mute)">Promoted</Tag>}
              </div>
              <h2>{business.name}</h2>
              <p>{business.area}</p>
              {business.offer && (
                <p className="business-card__offer">For members: {business.offer}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
