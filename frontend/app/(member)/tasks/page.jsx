import AppTitle from '@/components/layout/AppTitle';
import TaskCard from '@/components/member/TaskCard';
import { tasks } from '@/data/members';

export const metadata = { title: 'Tasks' };

export default function TasksPage() {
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
