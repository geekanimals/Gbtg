'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';
import { sendRequest, toMessage } from '@/lib/sendRequest';
import Field from './Field';
import ReadyToSend from './ReadyToSend';

const css = `
.request-form{display:grid;gap:18px}
.request-form[hidden]{display:none}
.request-form__error{color:var(--red);font-weight:500}
.request-form__note{font-size:14px;color:var(--mute)}
`;

// One form for every request on the site.
// fields: [{ name, label, type, required, placeholder, options, help, autoComplete }]
// extraAnswers: [{ label, value }] added to the message, for example the chosen problem.
export default function RequestForm({
  subject,
  fields,
  submitLabel = 'Send',
  extraAnswers = [],
  note,
  children,
}) {
  const [status, setStatus] = useState('editing'); // editing | sending | ready | sent
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const answers = [
      ...extraAnswers,
      ...fields.map((field) => ({
        label: field.label,
        value: String(data.get(field.name) || '').trim(),
      })),
    ];
    setMessage(toMessage(answers));
    setError('');
    setStatus('sending');
    try {
      const result = await sendRequest(subject, Object.fromEntries(data));
      setStatus(result.sent ? 'sent' : 'ready');
    } catch {
      setError('We could not send this. Please check your connection and try again.');
      setStatus('editing');
    }
  };

  const isDone = status === 'ready' || status === 'sent';

  return (
    <>
      <Style id="request-form" css={css} />
      {isDone && (
        <ReadyToSend
          subject={subject}
          message={message}
          sent={status === 'sent'}
          onEdit={() => setStatus('editing')}
        />
      )}
      <form className="request-form" onSubmit={submit} hidden={isDone}>
        {children}
        {fields.map((field) => (
          <Field key={field.name} {...field} />
        ))}
        {error && (
          <p className="request-form__error" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" full disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : submitLabel}
        </Button>
        {note && <p className="request-form__note">{note}</p>}
      </form>
    </>
  );
}
