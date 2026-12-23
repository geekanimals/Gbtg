'use client';

import { useId, useState } from 'react';
import Style from '@/components/ui/Style';
import { sendRequest, toEmailLink } from '@/lib/sendRequest';

const css = `
.newsletter-form,.newsletter-form>*{min-width:0}
.newsletter-form{display:grid;gap:10px;width:100%;max-width:480px}
.newsletter-form>label{font-size:14px;font-weight:500}
.newsletter-form__row{display:flex;gap:6px;padding:6px;border-radius:999px;background:#fff;border:1px solid var(--newsletter-line,transparent)}
.newsletter-form__row:focus-within{outline:3px solid var(--yellow);outline-offset:2px}
.newsletter-form input{flex:1;min-width:0;padding:8px 6px 8px 16px;border:0;outline:0;background:none;color:var(--ink)}
.newsletter-form input::placeholder{color:var(--mute)}
.newsletter-form button{min-height:44px;padding:8px 20px;border-radius:999px;background:var(--green-strong);color:#fff;font-size:14px;font-weight:500;cursor:pointer}
.newsletter-form button:hover{background:#0b2418}
.newsletter-form p{font-size:14px}
.newsletter-form p a{text-decoration:underline;text-underline-offset:3px;font-weight:500}
`;

const subject = 'Newsletter: please add me';

export default function NewsletterForm({ title }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    try {
      const result = await sendRequest(subject, { email });
      setStatus(result.sent ? 'sent' : 'email');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className="newsletter-form" onSubmit={submit}>
      <Style id="newsletter-form" css={css} />
      <label htmlFor={id}>{title}</label>
      <div className="newsletter-form__row">
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="submit">Subscribe</button>
      </div>
      <p role="status">
        {status === 'sent' && 'Thank you. You are on the list.'}
        {status === 'error' && 'That did not work. Please try again.'}
        {status === 'email' && (
          <>
            One last step:{' '}
            <a href={toEmailLink(subject, `Please add ${email} to the newsletter.`)}>
              send us this request by email
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
