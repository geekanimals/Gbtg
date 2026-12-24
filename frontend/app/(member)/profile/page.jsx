import AppTitle from '@/components/layout/AppTitle';
import MemberOnly from '@/components/member/MemberOnly';
import ProfileView from '@/components/member/ProfileView';
import { getPartnerGroups } from '@/lib/content';

export const metadata = { title: 'Profile' };

export default async function ProfilePage({ searchParams }) {
  const { welcome } = await searchParams;
  const groups = await getPartnerGroups();
  return (
    <>
      <AppTitle title="Profile" text="Your name, area, problems and settings." />
      <MemberOnly title="No profile yet" text="Your details are here once you have joined.">
        <ProfileView
          isNew={Boolean(welcome)}
          groupNames={groups.map((group) => group.name).reverse()}
        />
      </MemberOnly>
    </>
  );
}
