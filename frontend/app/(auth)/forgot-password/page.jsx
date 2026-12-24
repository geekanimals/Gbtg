import AuthFrame from '@/components/auth/AuthFrame';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

export const metadata = { title: 'Forgot your password?', robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthFrame>
      <div>
        <h1>Forgot your password?</h1>
        <p className="muted">Add your email and we will send you a link to set a new one.</p>
      </div>
      <ForgotPasswordForm />
    </AuthFrame>
  );
}
