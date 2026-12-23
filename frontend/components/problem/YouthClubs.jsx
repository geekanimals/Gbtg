import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';

const steps = [
  { title: 'Spot it', text: 'Find a real problem nearby.' },
  { title: 'Verify it', text: 'Check facts on the ground.' },
  { title: 'Report it', text: 'Send it to the right people.' },
  { title: 'Test a fix', text: 'Try one idea in two weeks.' },
  { title: 'Tell the story', text: 'Show what changed, and what did not.' },
];

export default function YouthClubs() {
  return (
    <Section background="var(--soft)">
      <SectionHead
        title="Youth Action Clubs"
        note="One chapter per school or college. Students run it, teachers guide it."
      />
      <Steps items={steps} />
    </Section>
  );
}
