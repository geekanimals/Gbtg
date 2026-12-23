import TaskCard from '@/components/member/TaskCard';
import BadgeRow from '@/components/member/BadgeRow';
import GroupTiles from '@/components/sections/GroupTiles';
import JoinBand from '@/components/sections/JoinBand';
import PhotoHero from '@/components/sections/PhotoHero';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import { howItWorks, tasks } from '@/data/members';

export const metadata = {
  title: 'Members Only',
  description: 'Do small tasks near home, earn points and see what your neighbourhood has done.',
};

export default function MembersPage() {
  return (
    <>
      <PhotoHero
        image="/images/site/hero-saplings.jpg"
        title="Your city, your impact."
        text="Do small tasks near home, earn points and see what your neighbourhood has done."
      >
        <Button href="/signup" variant="yellow">
          Join free
        </Button>
        <Button href="/login" variant="ghost">
          Log in
        </Button>
      </PhotoHero>
      <Section>
        <SectionHead title="How it works" />
        <Steps items={howItWorks} />
      </Section>
      <Section background="var(--soft)">
        <SectionHead title="Tasks you can do" linkLabel="All tasks" linkHref="/tasks" />
        <div className="grid-3">
          {tasks.slice(0, 3).map((task) => (
            <TaskCard key={task.slug} task={task} />
          ))}
        </div>
      </Section>
      <Section>
        <SectionHead title="Badges you can earn" />
        <BadgeRow />
      </Section>
      <Section background="var(--mint)">
        <SectionHead title="Groups" note="One for each problem." />
        <GroupTiles />
      </Section>
      <JoinBand title="Ready for your first task?" text="It takes two minutes to join.">
        <Button href="/signup" variant="yellow">
          Join free
        </Button>
      </JoinBand>
    </>
  );
}
