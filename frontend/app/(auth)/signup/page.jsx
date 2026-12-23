import AuthFrame from '@/components/auth/AuthFrame';
import SignupForm from '@/components/auth/SignupForm';

export const metadata = {
  title: 'Join the movement',
  description: 'Choose the city problem that bothers you most and join Give Back To Gurugram.',
};

// Problem pages link here with ?problem=water so that the choice is already made.
export default async function SignupPage({ searchParams }) {
  const { problem } = await searchParams;
  return (
    <AuthFrame>
      <SignupForm firstProblem={problem} />
    </AuthFrame>
  );
}
