import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';

const css = `
.story-card{display:grid;gap:14px;align-content:start}
.story-card__meta{font-size:14px;font-weight:500;color:var(--story-color)}
.story-card h3{margin-top:4px}
.story-card__partner{margin-top:6px;color:var(--mute);font-size:15px}
.story-card:hover h3{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
`;

export default function StoryList({ stories }) {
  return (
    <div className="grid-3">
      <Style id="story-card" css={css} />
      {stories.map((story) => {
        const problem = problemById[story.problem];
        return (
          <Link
            key={story.slug}
            className="story-card"
            href={`/stories/${story.slug}`}
            style={{ '--story-color': problem.color }}
          >
            <Photo
              src={story.image}
              contain={story.isPoster}
              background="var(--soft)"
              ratio="4/3"
              sizes="(max-width: 760px) 100vw, 400px"
            />
            <div>
              <p className="story-card__meta">{problem.shortName}</p>
              <h3>{story.title}</h3>
              <p className="story-card__partner">With {story.partner}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
