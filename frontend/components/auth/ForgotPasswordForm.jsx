'use client';

import { useState } from 'react';
import Notice from '@/components/ui/Notice';
import { api } from '@/lib/api';
import AccountForm from './AccountForm';

const fields = [
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
];

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  if (email) {
    return (
      <Notice tone="good">
        If {email} has an account, a link is on its way. It works for one hour. Please look in your
        spam folder too.
      </Notice>
    );
  }
  return (
    <AccountForm
      fields={fields}
      submitLabel="Send me a link"
      onSend={async (values) => {
        await api('/auth/forgot', { body: values });
        setEmail(values.email);
      }}
    />
  );
}
