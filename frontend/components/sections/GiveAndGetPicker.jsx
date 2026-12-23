'use client';

import { useState } from 'react';
import Chips from '@/components/ui/Chips';
import Style from '@/components/ui/Style';
import GiveAndGet from './GiveAndGet';

const css = `.give-get-picker{display:grid;gap:28px}`;

export default function GiveAndGetPicker({ groups }) {
  const [slug, setSlug] = useState(groups[0].slug);
  const group = groups.find((g) => g.slug === slug);
  return (
    <div className="give-get-picker">
      <Style id="give-get-picker" css={css} />
      <Chips
        label="Who are you?"
        options={groups.map((g) => ({ value: g.slug, label: g.name }))}
        value={slug}
        onChange={setSlug}
      />
      <GiveAndGet group={group} startHref={`/partners/${group.slug}`} />
    </div>
  );
}
