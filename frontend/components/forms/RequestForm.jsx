'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';
import { api, hasBackend } from '@/lib/api';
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
// type: the form's name in the backend (backend/src/validators/forms.js).
// path: for a form with its own address there, for example an event's RSVP.
// extraAnswers: [{ name, label, value }] sent with the rest, for example the chosen amount.
// thanks: { title, text } shown after sending.
export default function RequestForm({
  subject,
  type,
  path,
  fields,
  submitLabel = 'Send',
  extraAnswers = [],
  note,
  thanks,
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
      const values = {
        ...Object.fromEntries(extraAnswers.map(({ name, value }) => [name, value])),
        ...Object.fromEntries(data),
      };
      if (path && hasBackend) {
        await api(path, { body: values });
        setStatus('sent');
      } else {
        const result = await sendRequest(type, values);
        setStatus(result.sent ? 'sent' : 'ready');
      }
    } catch (problem) {
      setError(problem.message);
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
          thanks={thanks}
          onEdit={() => setStatus('editing')}
        />
      )}
      <form className="request-form" onSubmit={submit} hidden={isDone}>
        {children}
        {fields.map((field) => (
          <Field key={field.name} {...field} />
        ))}
        {/* Robots fill every input; people never see this one. */}
        <div hidden>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </div>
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
