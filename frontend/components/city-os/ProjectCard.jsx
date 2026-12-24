import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';

const css = `
.project-card{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff}
.project-card__body{display:flex;flex-direction:column;align-items:flex-start;gap:14px;flex:1;padding:24px}
.project-card h3{font-size:20px}
.project-card p{font-size:15px;color:var(--mute)}
.project-card .button{margin-top:auto}
`;

export default function ProjectCard({ project }) {
  const goals = project.goals.map((goal) => `${goal.value} ${goal.label}`).join(', ');
  return (
    <article className="project-card">
      <Style id="project-card" css={css} />
      <Photo
        src={project.image}
        ratio="16/9"
        squareCorners
        sizes="(max-width: 760px) 100vw, 380px"
      />
      <div className="project-card__body">
        <Tag color={problemById[project.problem].color}>{project.status}</Tag>
        <h3>{project.title}</h3>
        <p>{goals || project.summary}</p>
        <Button href={`/city-os/marketplace/${project.slug}`} full>
          See the project
        </Button>
      </div>
    </article>
  );
}
