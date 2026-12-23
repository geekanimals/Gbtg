import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Panel from '@/components/ui/Panel';

export const metadata = { title: 'Profile' };

export default function ProfilePage() {
  return (
    <>
      <AppTitle title="Profile" text="Your name, area, problems and settings." />
      <Panel>
        <EmptyState
          icon="user"
          title="No profile yet"
          text="Your details will be here once your account is open."
        >
          <Button href="/signup">Join the movement</Button>
        </EmptyState>
      </Panel>
    </>
  );
}
