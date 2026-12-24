import AuthFrame from '@/components/auth/AuthFrame';
import LinkAction from '@/components/auth/LinkAction';

export const metadata = {
  title: 'Confirm your email',
  robots: { index: false },
  referrer: 'no-referrer', // the address holds a one-time key
};

export default async function VerifyEmailPage({ searchParams }) {
  const { token = '' } = await searchParams;
  return (
    <AuthFrame>
      <div>
        <h1>One last step</h1>
        <p className="muted">Confirm your email to post proof and write in the groups.</p>
      </div>
      <LinkAction
        path="/auth/verify"
        body={{ token: String(token) }}
        label="Confirm my email"
        done="Your email is confirmed. Thank you."
        doneHref="/dashboard"
        doneLabel="Go to my dashboard"
      />
    </AuthFrame>
  );
}
