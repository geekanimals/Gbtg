'use client';

import { useState } from 'react';
import Notice from '@/components/ui/Notice';
import { api } from '@/lib/api';
import { useMember } from './MemberProvider';

// Asks a new member to confirm the email. Proof and posts open after that.
export default function EmailCheckNotice() {
  const { user } = useMember();
  const [message, setMessage] = useState('');
  if (!user?.needsEmailCheck) return null;

  const sendAgain = async () => {
    try {
      await api('/auth/verify/resend', { method: 'POST' });
      setMessage('Sent. Please look in your inbox and spam folder.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <Notice>
      Please confirm your email to post proof and write in groups. We sent a link to {user.email}.{' '}
      {message || (
        <button type="button" onClick={sendAgain}>
          Send it again
        </button>
      )}
    </Notice>
  );
}
