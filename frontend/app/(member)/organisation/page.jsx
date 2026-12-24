import AppTitle from '@/components/layout/AppTitle';
import MemberOnly from '@/components/member/MemberOnly';
import OrganisationView from '@/components/member/OrganisationView';

export const metadata = { title: 'My organisation' };

export default function OrganisationPage() {
  return (
    <>
      <AppTitle title="My organisation" text="For NGOs, companies, schools and offices." />
      <MemberOnly
        icon="building-2"
        title="Do you speak for an organisation?"
        text="Log in to add it. Our team checks it once."
      >
        <OrganisationView />
      </MemberOnly>
    </>
  );
}
