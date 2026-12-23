import AuthFrame from '@/components/auth/AuthFrame';
import LoginForm from '@/components/auth/LoginForm';

export const metadata = { title: 'Log in', robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthFrame>
      <div>
        <h1>Welcome back</h1>
        <p className="muted">Log in to see your tasks and groups.</p>
      </div>
      <LoginForm />
    </AuthFrame>
  );
}
