'use client';

import { useState } from 'react';
import Field from '@/components/forms/Field';
import PhotoInput from '@/components/forms/PhotoInput';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import { toFormData } from '@/lib/toFormData';
import EmailCheckNotice from './EmailCheckNotice';

const css = `
.proof-form{display:grid;gap:18px}
`;

// Today in the visitor's own time zone, as a date input wants it.
const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export default function ProofForm({ task }) {
  const [status, setStatus] = useState('editing'); // editing | sending | sent
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setStatus('sending');
    setError('');
    try {
      await api('/me/proofs', { body: await toFormData({ ...values, task: task.slug }) });
      setStatus('sent');
    } catch (problem) {
      setError(problem.message);
      setStatus('editing');
    }
  };

  if (status === 'sent') {
    return (
      <EmptyState
        icon="circle-check"
        title="Thank you. We have your proof."
        text={`Our team checks it, then ${task.points} points are added to your total.`}
      >
        <Button href="/dashboard">See my proofs</Button>
        <Button href="/tasks" variant="line">
          Choose another task
        </Button>
      </EmptyState>
    );
  }

  return (
    <form className="proof-form" onSubmit={submit} aria-label={`Proof for: ${task.title}`}>
      <Style id="proof-form" css={css} />
      <EmailCheckNotice />
      <PhotoInput required={task.needsPhoto !== false} />
      <Field label="Where" name="place" required placeholder="Street, sector or landmark" />
      <Field label="When" name="date" type="date" required max={today()} defaultValue={today()} />
      <Field label="Note" name="note" type="textarea" placeholder="What did you see or do?" />
      {error && <Notice tone="error">{error}</Notice>}
      <Button type="submit" full disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Submit for checking'}
      </Button>
    </form>
  );
}
