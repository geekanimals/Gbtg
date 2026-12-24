import TaskCard from '@/components/member/TaskCard';
import BadgeRow from '@/components/member/BadgeRow';
import GroupTiles from '@/components/sections/GroupTiles';
import JoinBand from '@/components/sections/JoinBand';
import PhotoHero from '@/components/sections/PhotoHero';
import JoinButton from '@/components/member/JoinButton';
import VisitorsOnly from '@/components/member/VisitorsOnly';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import { getMembersPage, getPageHead, getSettings, getTasks } from '@/lib/content';

export const metadata = {
  title: 'Members Only',
  description: 'Do small tasks near home, earn points and see what your neighbourhood has done.',
};

export default async function MembersPage() {
  const head = await getPageHead('members');
  const [tasks, settings, page] = await Promise.all([getTasks(), getSettings(), getMembersPage()]);
  return (
    <>
      <PhotoHero image={head.image} title={head.title} text={head.text}>
        <JoinButton variant="yellow">Join free</JoinButton>
        <VisitorsOnly>
          <Button href="/login" variant="ghost">
            Log in
          </Button>
        </VisitorsOnly>
      </PhotoHero>
      <Section>
        <SectionHead title="How it works" />
        <Steps items={page.howItWorks} />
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
        <SectionHead
          title="Levels and badges"
          note={`Everyone starts as ${settings.firstLevel}. Points lift you up.`}
        />
        <BadgeRow settings={settings} />
      </Section>
      <Section background="var(--mint)">
        <SectionHead title="Groups" note="One for each problem." />
        <GroupTiles />
      </Section>
      <JoinBand title="Ready for your first task?" text="It takes two minutes to join.">
        <JoinButton variant="yellow">Join free</JoinButton>
      </JoinBand>
    </>
  );
}
