'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMember } from '@/components/member/MemberProvider';
import Style from '@/components/ui/Style';
import { api, ApiError, hasBackend } from '@/lib/api';
import AccountForm from './AccountForm';

const css = `
.login-form__forgot{margin-top:-6px;font-size:14px;text-align:right}
.login-form__new{padding-top:4px;text-align:center}
`;

const fields = [
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    required: true,
    autoComplete: 'current-password',
  },
];

// next: the page to open after logging in.
export default function LoginForm({ next }) {
  const router = useRouter();
  const { setUser } = useMember();

  const logIn = async (values) => {
    if (!hasBackend) {
      throw new ApiError('Member accounts are not open yet, so you cannot log in for now.');
    }
    const { user } = await api('/auth/login', { body: values });
    setUser(user);
    router.push(next);
  };

  return (
    <AccountForm
      fields={fields}
      submitLabel="Log in"
      onSend={logIn}
      extra={
        <p className="login-form__forgot">
          <Style id="login-form" css={css} />
          <Link href="/forgot-password">Forgot your password?</Link>
        </p>
      }
    >
      <p className="login-form__new">
        New here? <Link href="/signup">Join the movement</Link>
      </p>
    </AccountForm>
  );
}
