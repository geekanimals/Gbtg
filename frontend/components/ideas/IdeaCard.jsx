import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { ideaKind } from './ideaKinds';

const css = `
.idea-card{display:grid;grid-template-rows:auto 1fr;height:100%;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}
.idea-card__text{display:grid;gap:12px;align-content:start;padding:clamp(20px,2vw,28px)}
.idea-card__text p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;color:var(--mute)}
.idea-card__text small{font-size:14px;color:var(--mute)}
.idea-card:hover h2{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.idea-card h2{font-size:clamp(19px,1.7vw,24px);line-height:1.28;letter-spacing:-.012em}
`;

export default function IdeaCard({ idea }) {
  const problem = problemById[idea.problem];
  return (
    <Link className="idea-card" href={`/ideas/${idea.slug}`}>
      <Style id="idea-card" css={css} />
      <Photo
        src={idea.photo || problem.image}
        ratio="16/10"
        squareCorners
        sizes="(max-width: 760px) 100vw, 440px"
      />
      <div className="idea-card__text">
        <Tag color={problem.color}>{ideaKind(idea.kind).label}</Tag>
        <h2>{idea.title}</h2>
        <p>{idea.text}</p>
        <small>
          {[
            idea.organisation || idea.author,
            idea.place,
            idea.supporters > 0 &&
              `${idea.supporters} ${idea.supporters === 1 ? 'supporter' : 'supporters'}`,
          ]
            .filter(Boolean)
            .join(', ')}
        </small>
      </div>
    </Link>
  );
}
