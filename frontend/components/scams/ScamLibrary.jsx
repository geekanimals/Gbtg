'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import EmptyState from '@/components/ui/EmptyState';
import SearchBox from '@/components/ui/SearchBox';
import Style from '@/components/ui/Style';
import ScamCard from './ScamCard';

const css = `
.scam-library{display:grid;gap:26px}
.scam-library__count{color:var(--mute)}
`;

export default function ScamLibrary({ scams }) {
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('all');

  const groups = [...new Set(scams.map((scam) => scam.group))].sort();
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = scams.filter((scam) => {
    const text = `${scam.name} ${scam.text} ${scam.group}`.toLowerCase();
    return (group === 'all' || scam.group === group) && words.every((word) => text.includes(word));
  });

  return (
    <div className="scam-library">
      <Style id="scam-library" css={css} />
      <SearchBox
        label="Search scams"
        placeholder="Try “OTP”, “QR code” or “job”"
        value={search}
        onChange={setSearch}
      />
      <Chips
        label="Kind of scam"
        options={[
          { value: 'all', label: `All ${scams.length}` },
          ...groups.map((name) => ({ value: name, label: name })),
        ]}
        value={group}
        onChange={setGroup}
      />
      <p className="scam-library__count" role="status">
        {found.length} {found.length === 1 ? 'scam' : 'scams'}
      </p>
      {found.length > 0 ? (
        <div className="grid-3">
          {found.map((scam) => (
            <ScamCard key={scam.slug} scam={scam} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="search"
          title="Nothing found"
          text="Try a shorter word. If something odd just happened to you, call 1930 without waiting."
        >
          <Button
            variant="line"
            onClick={() => {
              setSearch('');
              setGroup('all');
            }}
          >
            Show all scams
          </Button>
        </EmptyState>
      )}
    </div>
  );
}
