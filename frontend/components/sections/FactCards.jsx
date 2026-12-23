import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';

const css = `
.fact-card{display:grid;gap:14px;align-content:start}
.fact-card p{color:var(--mute)}
`;

export default function FactCards({ facts }) {
  return (
    <div className="grid-3">
      <Style id="fact-card" css={css} />
      {facts.map((fact) => (
        <article className="fact-card" key={fact.title}>
          <Photo src={fact.image} ratio="3/2" sizes="(max-width: 760px) 100vw, 400px" />
          <h3>{fact.title}</h3>
          <p>{fact.text}</p>
        </article>
      ))}
    </div>
  );
}
