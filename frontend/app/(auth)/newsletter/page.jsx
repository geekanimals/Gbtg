import AuthFrame from '@/components/auth/AuthFrame';
import LinkAction from '@/components/auth/LinkAction';

export const metadata = { title: 'Get The Gurugram Monthly', robots: { index: false } };

// The page behind the button in the first email.
export default async function ConfirmNewsletterPage({ searchParams }) {
  const { key = '' } = await searchParams;
  return (
    <AuthFrame>
      <div>
        <h1>One last click</h1>
        <p className="muted">Then you get The Gurugram Monthly by email. You can leave any time.</p>
      </div>
      <LinkAction
        path="/newsletter/confirm"
        body={{ key: String(key) }}
        label="Yes, send it to me"
        done="Thank you. You are on the list."
        doneHref="/newsletters"
        doneLabel="Read past issues"
      />
    </AuthFrame>
  );
}
