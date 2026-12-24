import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';
import TaskCard from '@/components/member/TaskCard';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { getTasks } from '@/lib/content';

export const generateMetadata = guideMetadata('give-back-to-get-more');

export default async function GetMorePage() {
  const tasks = (await getTasks()).slice(0, 10);
  return (
    <GuidePage
      slug="give-back-to-get-more"
      action={
        <Button href="/signup" variant="yellow">
          Join free
        </Button>
      }
    >
      <Section background="var(--soft)">
        <SectionHead
          title="Your first missions"
          note="Small things to start with. Each one brings points after a check."
          linkLabel="All missions"
          linkHref="/tasks"
        />
        <div className="grid-3">
          {tasks.map((task) => (
            <TaskCard key={task.slug} task={task} />
          ))}
        </div>
      </Section>
    </GuidePage>
  );
}
