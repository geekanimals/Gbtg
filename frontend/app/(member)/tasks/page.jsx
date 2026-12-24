import AppTitle from '@/components/layout/AppTitle';
import TaskCard from '@/components/member/TaskCard';
import { getTasks } from '@/lib/content';

export const metadata = { title: 'Tasks' };

export default async function TasksPage() {
  const tasks = await getTasks();
  return (
    <>
      <AppTitle title="Tasks" text="Pick one, do it near home and post your proof." />
      <div className="grid-3">
        {tasks.map((task) => (
          <TaskCard key={task.slug} task={task} />
        ))}
      </div>
    </>
  );
}
