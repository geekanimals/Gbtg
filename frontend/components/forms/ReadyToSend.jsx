'use client';

import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';
import { site } from '@/data/site';
import { toEmailLink } from '@/lib/sendRequest';

const css = `
.ready{display:grid;gap:16px}
.ready:focus{outline:0}
.ready h3{font-size:21px}
.ready pre{max-height:240px;overflow:auto;padding:16px;border-radius:12px;background:var(--mint);color:var(--ink);font:inherit;font-size:15px;white-space:pre-wrap;overflow-wrap:anywhere}
`;

// What a visitor sees after a form: a thank-you when the backend took it, or the
// message ready to email while there is no backend yet.
export default function ReadyToSend({ subject, message, sent, thanks, onEdit }) {
  const box = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => box.current?.focus(), []);

  if (sent) {
    return (
      <div className="ready" ref={box} tabIndex={-1} role="status">
        <Style id="ready" css={css} />
        <h3>{thanks?.title || 'Thank you. We have it.'}</h3>
        <p>{thanks?.text || 'Our team will write back to you soon.'}</p>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ready" ref={box} tabIndex={-1}>
      <Style id="ready" css={css} />
      <h3>One last step: send it by email</h3>
      <p>
        Your message is ready. It has not been sent yet. Open it in your email app, or copy it and
        send it to {site.email}.
      </p>
      <pre>{message}</pre>
      <div className="actions">
        <Button href={toEmailLink(subject, message)} icon="mail">
          Open in email
        </Button>
        <Button variant="line" onClick={copy}>
          {copied ? 'Copied' : 'Copy message'}
        </Button>
        <Button variant="line" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </div>
  );
}
