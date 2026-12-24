'use client';

import { useId, useState } from 'react';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { api, hasBackend } from '@/lib/api';
import { toEmailLink } from '@/lib/sendRequest';

const css = `
.newsletter-form,.newsletter-form>*{min-width:0}
.newsletter-form{display:grid;gap:10px;width:100%;max-width:480px}
.newsletter-form>label{font-size:14px;font-weight:500}
.newsletter-form__row{display:flex;gap:6px;padding:6px;border-radius:999px;background:#fff;border:1px solid var(--newsletter-line,transparent);overflow:hidden}
.newsletter-form--line{--newsletter-line:#b9c8bf}
.newsletter-form__row:focus-within{outline:3px solid var(--yellow);outline-offset:2px}
.newsletter-form input{flex:1;min-width:0;padding:8px 6px 8px 16px;border:0;outline:0;background:none;color:var(--ink)}
.newsletter-form input:autofill{-webkit-text-fill-color:var(--ink);box-shadow:inset 0 0 0 100px #fff}
.newsletter-form input::placeholder{color:var(--mute)}
.newsletter-form button{min-height:44px;padding:8px 20px;border-radius:999px;background:var(--green-strong);color:#fff;font-size:14px;font-weight:500;cursor:pointer}
.newsletter-form button:hover{background:#0b2418}
.newsletter-form button:disabled{opacity:.6;cursor:default}
.newsletter-form p{font-size:14px}
.newsletter-form p a{text-decoration:underline;text-underline-offset:3px;font-weight:500}
.newsletter-done{display:flex;align-items:flex-start;gap:14px;width:100%;max-width:480px;padding:18px 20px;border-radius:18px;background:#fff;color:var(--ink);overflow-wrap:anywhere}
.newsletter-done svg{flex:none;color:var(--green)}
.newsletter-done b{display:block;font-weight:600}
.newsletter-done span{font-size:14px;color:var(--mute)}
`;

const subject = 'Newsletter: please add me';

// line: a border, for a light background.
export default function NewsletterForm({ title, line = false }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('editing'); // editing | sending | confirm | joined | email
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    if (!hasBackend) {
      setStatus('email');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const { needsConfirm } = await api('/newsletter', { body: { email } });
      setStatus(needsConfirm ? 'confirm' : 'joined');
    } catch (problem) {
      setError(problem.message);
      setStatus('editing');
    }
  };

  if (status === 'confirm' || status === 'joined') {
    return (
      <div className="newsletter-done" role="status">
        <Style id="newsletter-form" css={css} />
        <Icon name={status === 'confirm' ? 'mail' : 'circle-check'} size={26} />
        <div>
          <b>{status === 'confirm' ? 'Please look in your inbox' : 'You are on the list'}</b>
          <span>
            {status === 'confirm'
              ? `We sent an email to ${email}. Press the button in it and you are on the list. Not there? Look in your spam folder.`
              : `The next Gurugram Monthly comes to ${email}. It is one email a month, and you can leave any time.`}
          </span>
        </div>
      </div>
    );
  }

  return (
    <form className={`newsletter-form${line ? ' newsletter-form--line' : ''}`} onSubmit={submit}>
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
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'One moment…' : 'Subscribe'}
        </button>
      </div>
      <p role="status">
        {error}
        {status === 'email' && (
          <>
            One last step:{' '}
            <a href={toEmailLink(subject, `Please add ${email} to the newsletter.`)}>
              send us this request by email
            </a>
            .
          </>
        )}
        {!error && status !== 'email' && 'One email a month. Leave any time.'}
      </p>
    </form>
  );
}
