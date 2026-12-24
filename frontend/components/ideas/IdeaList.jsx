'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import EmptyState from '@/components/ui/EmptyState';
import { ideaKinds } from './ideaKinds';
import IdeaCard from './IdeaCard';

const kinds = [
  { value: '', label: 'All' },
  ...ideaKinds
    .filter((kind) => kind.value !== 'blog')
    .map(({ value, plural }) => ({ value, label: plural })),
];

export default function IdeaList({ ideas }) {
  const [kind, setKind] = useState('');
  const shown = ideas.filter((idea) => !kind || idea.kind === kind);
  return (
    <>
      <Chips label="Show" options={kinds} value={kind} onChange={setKind} />
      {shown.length > 0 ? (
        <div className="grid-3">
          {shown.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="lightbulb"
          title="Nothing here yet"
          text="Be the first. Our team reads every idea before it goes online."
        >
          <Button href="/my-ideas">Share an idea</Button>
        </EmptyState>
      )}
    </>
  );
}
