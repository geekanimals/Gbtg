import AuthFrame from '@/components/auth/AuthFrame';
import LinkAction from '@/components/auth/LinkAction';

export const metadata = { title: 'Leave the newsletter', robots: { index: false } };

export default async function UnsubscribePage({ searchParams }) {
  const { key = '' } = await searchParams;
  return (
    <AuthFrame>
      <div>
        <h1>Leave the newsletter?</h1>
        <p className="muted">We will not send you city news any more.</p>
      </div>
      <LinkAction
        path="/newsletter/unsubscribe"
        body={{ key: String(key) }}
        label="Take me off the list"
        done="Done. You are off the list."
        doneHref="/"
        doneLabel="Back to the website"
      />
    </AuthFrame>
  );
}
