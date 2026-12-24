'use client';

import { useRouter } from 'next/navigation';
import { useMember } from '@/components/member/MemberProvider';
import { api } from '@/lib/api';
import AccountForm from './AccountForm';

const fields = [
  {
    name: 'password',
    label: 'New password',
    type: 'password',
    required: true,
    minLength: 8,
    autoComplete: 'new-password',
    help: 'At least 8 characters.',
  },
];

export default function ResetPasswordForm({ token }) {
  const router = useRouter();
  const { setUser } = useMember();
  return (
    <AccountForm
      fields={fields}
      submitLabel="Save and log in"
      onSend={async ({ password }) => {
        const { user } = await api('/auth/reset', { body: { token, password } });
        setUser(user);
        router.push('/dashboard');
      }}
    />
  );
}
