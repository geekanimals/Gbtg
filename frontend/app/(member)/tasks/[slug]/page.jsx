import { notFound } from 'next/navigation';
import AppTitle from '@/components/layout/AppTitle';
import MemberOnly from '@/components/member/MemberOnly';
import ProofForm from '@/components/member/ProofForm';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Panel from '@/components/ui/Panel';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { getProblems, getTasks } from '@/lib/content';

const css = `
.task-page{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:20px;align-items:start}
@media(max-width:1180px){.task-page{grid-template-columns:minmax(0,1fr)}}
`;

const findTask = async (params) => {
  const { slug } = await params;
  return (await getTasks()).find((task) => task.slug === slug);
};

export async function generateStaticParams() {
  return (await getTasks()).map((task) => ({ slug: task.slug }));
}

export async function generateMetadata({ params }) {
  const task = await findTask(params);
  return task ? { title: task.title } : {};
}

export default async function TaskPage({ params }) {
  const task = await findTask(params);
  if (!task) notFound();
  const problem = (await getProblems()).find((item) => item.id === task.problem);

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
        <MemberOnly
          icon="camera"
          title="Done it? Post your proof"
          text="Log in to add your photo and earn the points."
        >
          <Panel title="Post your proof">
            <ProofForm task={task} />
          </Panel>
        </MemberOnly>
      </div>
    </>
  );
}
