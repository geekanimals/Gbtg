import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';

const css = `
.featured-story{display:grid;grid-template-columns:1fr 1fr;border-radius:28px;overflow:hidden;background:var(--deep);color:#fff}
.featured-story__text{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:18px;min-height:480px;padding:clamp(26px,4.4vw,56px)}
.featured-story__problem{font-size:15px;font-weight:500;color:var(--yellow)}
@media(max-width:860px){.featured-story{grid-template-columns:1fr}.featured-story>.photo{height:260px;min-height:0}.featured-story__text{min-height:0}}
`;

export default function FeaturedStory({ story }) {
  return (
    <div className="featured-story">
      <Style id="featured-story" css={css} />
      <Photo
        src={story.image}
        fill
        contain={story.isPoster}
        background="var(--mint)"
        squareCorners
        priority
      />
      <div className="featured-story__text">
        <p className="featured-story__problem">{problemById[story.problem].shortName}</p>
        <h2>{story.title}</h2>
        <p className="lead">{story.points[0].text}</p>
        <Button href={`/stories/${story.slug}`} variant="yellow">
          Read the story
        </Button>
      </div>
    </div>
  );
}
