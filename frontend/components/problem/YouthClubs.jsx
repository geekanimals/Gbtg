import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import { getInvolvePage } from '@/lib/content';

export default async function YouthClubs() {
  const { youthClubSteps } = await getInvolvePage();
  return (
    <Section background="var(--soft)">
      <SectionHead
        title="Youth Action Clubs"
        note="One chapter per school or college. Students run it, teachers guide it."
      />
      <Steps items={youthClubSteps} />
    </Section>
  );
}
