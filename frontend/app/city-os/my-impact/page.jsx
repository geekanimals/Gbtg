import AppTitle from '@/components/layout/AppTitle';
import ImpactView from '@/components/member/ImpactView';
import MemberOnly from '@/components/member/MemberOnly';
import PreviewNote from '@/components/member/PreviewNote';
import { getSettings } from '@/lib/content';

export const metadata = { title: 'My impact', robots: { index: false } };

export default async function MyImpactPage() {
  const settings = await getSettings();
  return (
    <>
      <AppTitle title="My impact" text="Your record of what you gave to the city." />
      <PreviewNote />
      <MemberOnly
        icon="hand-heart"
        title="Your record starts with your first task"
        text="Log in to see what you have done for the city."
      >
        <ImpactView settings={settings} />
      </MemberOnly>
    </>
  );
}
