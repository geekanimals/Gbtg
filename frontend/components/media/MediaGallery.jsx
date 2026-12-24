'use client';

import { useState } from 'react';
import Chips from '@/components/ui/Chips';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';

const css = `
.media-gallery{display:grid;gap:28px}
.media-gallery ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,280px),1fr));gap:20px}
.media-gallery li{display:grid;gap:8px;align-content:start}
.media-gallery li p{font-size:14px;color:var(--mute)}
@media(max-width:560px){.media-gallery ul{gap:14px}}
`;

// media: [{ src, title, kind }]
export default function MediaGallery({ media }) {
  const kinds = [...new Set(media.map((item) => item.kind))];
  const [kind, setKind] = useState('all');
  const shown = media.filter((item) => kind === 'all' || item.kind === kind);
  return (
    <div className="media-gallery">
      <Style id="media-gallery" css={css} />
      <Chips
        label="Kind of picture"
        options={[{ value: 'all', label: 'All' }, ...kinds.map((k) => ({ value: k, label: k }))]}
        value={kind}
        onChange={setKind}
      />
      <ul>
        {shown.map((item) => (
          <li key={item.src}>
            <Photo
              src={item.src}
              alt={item.title}
              ratio="4/3"
              contain={item.kind !== 'Campaigns'}
              background="var(--soft)"
              sizes="(max-width: 760px) 50vw, 400px"
            />
            <p>{item.title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
