import Card from '@/components/ui/Card';
import IconBadge from '@/components/ui/IconBadge';
import Style from '@/components/ui/Style';
import TextLink from '@/components/ui/TextLink';
import { problemById } from '@/data/problems';

const css = `
.task-card__top{display:flex;align-items:center;justify-content:space-between}
.task-card__points{padding:8px 14px;border-radius:999px;background:var(--yellow);font-size:14px;font-weight:600}
`;

export default function TaskCard({ task }) {
  const problem = problemById[task.problem];
  return (
    <Card>
      <Style id="task-card" css={css} />
      <div className="task-card__top">
        <IconBadge name={task.icon} size={54} background={problem.color} color="#fff" />
        <span className="task-card__points">{task.points} points</span>
      </div>
      <h3>{task.title}</h3>
      <p>{task.text}</p>
      <div className="card__end">
        <TextLink href={`/tasks/${task.slug}`}>See task</TextLink>
      </div>
    </Card>
  );
}
