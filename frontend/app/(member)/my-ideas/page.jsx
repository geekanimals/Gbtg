import AppTitle from '@/components/layout/AppTitle';
import IdeasView from '@/components/member/IdeasView';
import MemberOnly from '@/components/member/MemberOnly';

export const metadata = { title: 'My ideas' };

export default function MyIdeasPage() {
  return (
    <>
      <AppTitle title="My ideas" text="Campaigns, solutions and blogs you write for the city." />
      <MemberOnly
        icon="lightbulb"
        title="Have an idea for the city?"
        text="Log in to start a campaign, propose a solution or write a blog."
      >
        <IdeasView />
      </MemberOnly>
    </>
  );
}
