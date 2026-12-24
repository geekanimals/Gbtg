'use client';

import { useState } from 'react';
import Field from '@/components/forms/Field';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';

const css = `
.account-form{display:grid;gap:18px}
.account-form a:not(.button){color:var(--green-strong);font-weight:500;text-decoration:underline;text-underline-offset:3px}
`;

// Fields, a button and clear messages. onSend gets the values and does the work; an error it
// throws is shown here, beside the right field when the backend names one.
// extra: more inputs between the fields and the button.
export default function AccountForm({ fields, submitLabel, onSend, extra, children }) {
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setIsSending(true);
    setError(null);
    try {
      await onSend(values);
    } catch (problem) {
      setError(problem);
    }
    setIsSending(false);
  };

  const isShownBesideField = fields.some((field) => error?.fields?.[field.name]);
  return (
    <form className="account-form" onSubmit={submit}>
      <Style id="account-form" css={css} />
      {fields.map((field) => (
        <Field key={field.name} {...field} error={error?.fields?.[field.name]} />
      ))}
      {extra}
      {error && !isShownBesideField && <Notice tone="error">{error.message}</Notice>}
      <Button type="submit" full disabled={isSending}>
        {isSending ? 'One moment…' : submitLabel}
      </Button>
      {children}
    </form>
  );
}
