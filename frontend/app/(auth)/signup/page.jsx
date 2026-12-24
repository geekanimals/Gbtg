import AuthFrame from '@/components/auth/AuthFrame';
import SignupForm from '@/components/auth/SignupForm';
import SkipForMembers from '@/components/auth/SkipForMembers';
import { getPartnerGroups, getSettings } from '@/lib/content';

export const metadata = {
  title: 'Join the movement',
  description: 'Choose the city problem that bothers you most and join Give Back To Gurugram.',
};

// Problem pages link here with ?problem=water so that the choice is already made.
export default async function SignupPage({ searchParams }) {
  const { problem } = await searchParams;
  const [groups, { googleLogin }] = await Promise.all([getPartnerGroups(), getSettings()]);
  return (
    <AuthFrame>
      <SkipForMembers to="/dashboard" />
      <SignupForm
        hasGoogle={googleLogin}
        firstProblem={problem}
        groupNames={groups.map((group) => group.name).reverse()}
      />
    </AuthFrame>
  );
}
