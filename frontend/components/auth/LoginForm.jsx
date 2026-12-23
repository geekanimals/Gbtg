'use client';

import Link from 'next/link';
import { useState } from 'react';
import Field from '@/components/forms/Field';
import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';

const css = `
.login-form{display:grid;gap:18px}
.login-form__message{padding:14px 18px;border-radius:14px;background:#fdf1cd;font-size:15px}
.login-form a:not(.button){color:var(--green-strong);font-weight:500;text-decoration:underline;text-underline-offset:3px}
`;

// Connect this to the backend's login. Until then it says so instead of pretending.
export default function LoginForm() {
  const [tried, setTried] = useState(false);

  return (
    <form
      className="login-form"
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
      }}
    >
      <Style id="login-form" css={css} />
      <Field label="Email" type="email" name="email" required autoComplete="email" />
      <Field
        label="Password"
        type="password"
        name="password"
        required
        autoComplete="current-password"
      />
      {tried && (
        <p className="login-form__message" role="alert">
          Member accounts are not open yet, so you cannot log in for now.{' '}
          <Link href="/signup">Join the movement</Link> and we will tell you when they open.
        </p>
      )}
      <Button type="submit" full>
        Log in
      </Button>
      <p>
        New here? <Link href="/signup">Join the movement</Link>
      </p>
    </form>
  );
}
