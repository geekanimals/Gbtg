'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import AccountForm from './AccountForm';

const css = `
.code-form{display:grid;gap:22px}
.code-form input{height:64px;padding-left:calc(16px + .32em);font-size:28px;font-weight:600;letter-spacing:.32em;text-align:center}
.code-form__more{display:grid;gap:12px}
`;

const fields = [
  {
    name: 'code',
    label: '6-digit code',
    required: true,
    inputMode: 'numeric',
    autoComplete: 'one-time-code', // phones offer the code from the email
    pattern: '[0-9 ]{6,8}',
    maxLength: 8,
    autoFocus: true,
  },
];

// The last step of signing up: the code from the email.
// pending: { key, email, waitSeconds, isMailed } from the backend.
export default function CodeForm({ pending, onDone, onChangeEmail }) {
  const [wait, setWait] = useState(pending.waitSeconds);
  const [message, setMessage] = useState(null); // { tone, text }

  useEffect(() => {
    if (wait <= 0) return undefined;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const finish = async ({ code }) => {
    setMessage(null);
    const { user } = await api('/auth/signup/confirm', { body: { key: pending.key, code } });
    onDone(user);
  };

  const sendAgain = async () => {
    setMessage(null);
    try {
      await api('/auth/signup/code', { body: { key: pending.key } });
      setWait(pending.waitSeconds);
      setMessage({ tone: 'good', text: 'A new code is on its way. The old one no longer works.' });
    } catch (error) {
      setMessage({ tone: 'error', text: error.message });
    }
  };

  return (
    <>
      <div>
        <h1>Check your email</h1>
        <p className="muted">
          We sent a code to <b>{pending.email}</b>. It works for 10 minutes. Please look in your
          spam folder too.
        </p>
      </div>
      <div className="code-form">
        <Style id="code-form" css={css} />
        {!pending.isMailed && (
          <Notice>
            Email is not set up on this computer yet. For testing, the code is in the terminal of
            the backend.
          </Notice>
        )}
        <AccountForm fields={fields} submitLabel="Make my account" onSend={finish} />
        {message && <Notice tone={message.tone}>{message.text}</Notice>}
        <div className="code-form__more">
          <Button variant="line" full disabled={wait > 0} onClick={sendAgain}>
            {wait > 0 ? `Send a new code in ${wait} s` : 'Send a new code'}
          </Button>
          <Button variant="line" full onClick={onChangeEmail}>
            Change my email
          </Button>
        </div>
      </div>
    </>
  );
}
