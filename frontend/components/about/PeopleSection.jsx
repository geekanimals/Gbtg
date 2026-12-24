import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';

const css = `
.founder{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:clamp(28px,5.5vw,72px);align-items:center}
.founder__role{font-size:18px;font-weight:500;color:var(--green-strong)}
.portrait{display:flex;align-items:center;justify-content:center;aspect-ratio:var(--portrait,1/1);border-radius:var(--radius);background:var(--mint);color:var(--green)}
.team{display:grid;gap:26px}
.team ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,240px),1fr));gap:24px}
.team li{display:grid;gap:14px}
.team li p{color:var(--mute);font-size:15px}
@media(max-width:860px){.founder{grid-template-columns:minmax(0,1fr)}.founder .portrait,.founder .photo{max-width:320px;width:100%}}
`;

// A photo when the person has one, otherwise a simple figure.
function Portrait({ person, ratio = '1/1' }) {
  if (person.photo) {
    return <Photo src={person.photo} alt={person.name} ratio={ratio} sizes="400px" />;
  }
  return (
    <div className="portrait" style={{ '--portrait': ratio }}>
      <Icon name="user" size={56} />
    </div>
  );
}

// page: the entry "About us" of the admin panel.
export default function PeopleSection({ page }) {
  const founder = {
    name: page.founderName,
    role: page.founderRole,
    photo: page.founderPhoto,
    story: page.founderStory,
  };
  return (
    <Section>
      <Style id="people" css={css} />
      <div className="founder">
        <Portrait person={founder} ratio="5/6" />
        <div className="stack">
          <h2>{founder.name}</h2>
          <p className="founder__role">{founder.role}</p>
          {founder.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <div className="team">
        <h2>The team</h2>
        <ul>
          {page.team.map((person) => (
            <li key={person.name}>
              <Portrait person={person} />
              <div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
