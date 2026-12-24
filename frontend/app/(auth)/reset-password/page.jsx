import AuthFrame from '@/components/auth/AuthFrame';
import ResetPasswordForm from '@/components/auth/ResetPasswordForm';

export const metadata = {
  title: 'Set a new password',
  robots: { index: false },
  referrer: 'no-referrer', // the address holds a one-time key
};

export default async function ResetPasswordPage({ searchParams }) {
  const { token = '' } = await searchParams;
  return (
    <AuthFrame>
      <div>
        <h1>Set a new password</h1>
        <p className="muted">You will be logged out on your other devices.</p>
      </div>
      <ResetPasswordForm token={String(token)} />
    </AuthFrame>
  );
}
