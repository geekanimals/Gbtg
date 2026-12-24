import AuthFrame from '@/components/auth/AuthFrame';
import GoogleButton from '@/components/auth/GoogleButton';
import LoginForm from '@/components/auth/LoginForm';
import SkipForMembers from '@/components/auth/SkipForMembers';
import Notice from '@/components/ui/Notice';
import { getSettings } from '@/lib/content';

export const metadata = { title: 'Log in', robots: { index: false } };

// Only pages of this website; a full address in ?next= is ignored.
const isOwnPage = (path) => typeof path === 'string' && /^\/[a-z0-9]/i.test(path);

// Why the way back from Google did not work (backend/src/controllers/google.js).
const problems = {
  google: 'Logging in with Google did not work. Please try again, or use your email.',
  closed: 'This account is closed. Please write to us.',
};

export default async function LoginPage({ searchParams }) {
  const { next, problem } = await searchParams;
  const { googleLogin } = await getSettings();
  const nextPage = isOwnPage(next) ? next : '/dashboard';
  return (
    <AuthFrame>
      <SkipForMembers to={nextPage} />
      <div>
        <h1>Welcome back</h1>
        <p className="muted">Log in to see your tasks and groups.</p>
      </div>
      {Object.hasOwn(problems, problem || '') && <Notice tone="error">{problems[problem]}</Notice>}
      {googleLogin && <GoogleButton next={nextPage} />}
      <LoginForm next={nextPage} />
    </AuthFrame>
  );
}
