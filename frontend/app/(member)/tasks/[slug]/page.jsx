import { notFound } from 'next/navigation';
import AppTitle from '@/components/layout/AppTitle';
import ProofForm from '@/components/member/ProofForm';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Panel from '@/components/ui/Panel';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { taskBySlug, tasks } from '@/data/members';
import { problemById } from '@/data/problems';

const css = `
.task-page{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:20px;align-items:start}
@media(max-width:1180px){.task-page{grid-template-columns:minmax(0,1fr)}}
`;

export function generateStaticParams() {
  return tasks.map((task) => ({ slug: task.slug }));
}

export async function generateMetadata({ params }) {
  const task = taskBySlug[(await params).slug];
  return task ? { title: task.title } : {};
}

export default async function TaskPage({ params }) {
  const task = taskBySlug[(await params).slug];
  if (!task) notFound();
  const problem = problemById[task.problem];

  return (
    <>
      <Style id="task-page" layer="page" css={css} />
      <Breadcrumb items={[{ label: 'Tasks', href: '/tasks' }, { label: task.title }]} />
      <AppTitle title={task.title} text={`${task.points} points after checking`} />
      <div className="task-page">
        <Panel>
          <Photo src={problem.sideImage} ratio="16/9" sizes="700px" />
          <p>{task.text}</p>
          <TickList items={task.rules} color={problem.color} />
        </Panel>
        <Panel title="Post your proof">
          <ProofForm taskTitle={task.title} />
        </Panel>
      </div>
    </>
  );
}
