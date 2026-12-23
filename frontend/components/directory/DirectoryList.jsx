'use client';

import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import EmptyState from '@/components/ui/EmptyState';
import Photo from '@/components/ui/Photo';
import SearchBox from '@/components/ui/SearchBox';
import Style from '@/components/ui/Style';

const css = `
.directory-list{display:grid;gap:26px}
.directory-list__count{color:var(--mute)}
.directory-list ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:16px}
.directory-list li a{display:grid;grid-template-columns:84px minmax(0,1fr);gap:20px;align-items:center;height:100%;padding:22px;border:1px solid var(--line);border-radius:var(--radius);background:#fff;transition:border-color .18s}
.directory-list li a:hover{border-color:var(--deep)}
.directory-list h3{font-size:19px}
.directory-list__type{font-size:14px;font-weight:500;color:var(--green-strong)}
.directory-list__text{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:6px;font-size:15px;color:var(--mute)}
@media(max-width:480px){.directory-list li a{grid-template-columns:60px minmax(0,1fr);gap:14px;padding:16px}}
`;

export default function DirectoryList({ organisations, types }) {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const labels = Object.fromEntries(types.map((item) => [item.value, item.label]));

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = organisations.filter((organisation) => {
    const text =
      `${organisation.name} ${organisation.summary} ${labels[organisation.category]}`.toLowerCase();
    return (
      (type === 'all' || organisation.category === type) &&
      words.every((word) => text.includes(word))
    );
  });

  return (
    <div className="directory-list">
      <Style id="directory-list" css={css} />
      <SearchBox
        label="Search the directory"
        placeholder="Search by name or service"
        value={search}
        onChange={setSearch}
      />
      <Chips
        label="Kind of organisation"
        options={[{ value: 'all', label: 'All' }, ...types]}
        value={type}
        onChange={setType}
      />
      <p className="directory-list__count" role="status">
        {found.length} {found.length === 1 ? 'organisation' : 'organisations'}
      </p>
      {found.length > 0 ? (
        <ul>
          {found.map((organisation) => (
            <li key={organisation.slug}>
              <Link href={`/directory/${organisation.slug}`}>
                <Photo src={organisation.logo} ratio="1/1" contain sizes="100px" />
                <div>
                  <p className="directory-list__type">{labels[organisation.category]}</p>
                  <h3>{organisation.name}</h3>
                  <p className="directory-list__text">{organisation.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon="search" title="Nothing found" text="Try another word or show everyone.">
          <Button
            variant="line"
            onClick={() => {
              setSearch('');
              setType('all');
            }}
          >
            Show all
          </Button>
        </EmptyState>
      )}
    </div>
  );
}
