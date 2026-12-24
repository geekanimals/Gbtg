'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import { useMember } from '@/components/member/MemberProvider';
import { api } from '@/lib/api';

// The page behind a link in an email: one button, then the result. It waits for a click because
// some mail programs open every link by themselves.
export default function LinkAction({ path, body, label, done, doneHref, doneLabel }) {
  const { setUser } = useMember();
  const [status, setStatus] = useState('waiting'); // waiting | sending | done
  const [error, setError] = useState('');

  const act = async () => {
    setStatus('sending');
    setError('');
    try {
      await api(path, { body });
      setStatus('done');
      const { user } = await api('/auth/me');
      setUser(user);
    } catch (problem) {
      setError(problem.message);
      setStatus((now) => (now === 'done' ? now : 'waiting'));
    }
  };

  if (status === 'done') {
    return (
      <>
        <Notice tone="good">{done}</Notice>
        <Button href={doneHref} full>
          {doneLabel}
        </Button>
      </>
    );
  }
  return (
    <>
      {error && <Notice tone="error">{error}</Notice>}
      <Button full onClick={act} disabled={status === 'sending'}>
        {status === 'sending' ? 'One moment…' : label}
      </Button>
    </>
  );
}
