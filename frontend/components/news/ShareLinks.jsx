'use client';

import { useState } from 'react';
import Style from '@/components/ui/Style';

const css = `
.share-links{display:grid;gap:12px}
.share-links p{font-weight:500}
.share-links div{display:flex;flex-wrap:wrap;gap:10px}
.share-links a,.share-links button{display:inline-flex;align-items:center;min-height:42px;padding:8px 18px;border:1px solid #c4d1c9;border-radius:999px;font-size:14px;font-weight:500;cursor:pointer}
.share-links a:hover,.share-links button:hover{background:var(--mint)}
`;

export default function ShareLinks({ title, url }) {
  const [copied, setCopied] = useState(false);
  const link = encodeURIComponent(url);
  const places = [
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${link}`],
    ['X', `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${link}`],
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="share-links">
      <Style id="share-links" css={css} />
      <p>Share</p>
      <div>
        {places.map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        ))}
        <button type="button" onClick={copy}>
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
    </div>
  );
}
