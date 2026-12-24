import IconBadge from '@/components/ui/IconBadge';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';

const css = `
.activity-list{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:clamp(24px,4vw,56px)}
.activity-list li{display:flex;align-items:center;gap:20px;padding:21px 0;border-bottom:1px solid var(--line)}
.activity-list li:last-child{border-bottom:0}
.activity-list h3{font-size:20px}
.activity-list p{color:var(--mute)}
@media(max-width:860px){.activity-list{grid-template-columns:minmax(0,1fr)}.activity-list>.photo{height:260px;min-height:0}}
`;

const icons = ['flag', 'heart', 'users', 'star', 'sparkles'];

export default function ActivityList({ problem }) {
  return (
    <div className="activity-list">
      <Style id="activity-list" css={css} />
      <Photo src={problem.sideImage} fill sizes="(max-width: 860px) 100vw, 420px" />
      <ul>
        {problem.activities.map((activity, index) => (
          <li key={activity.title}>
            <IconBadge
              name={icons[index % icons.length]}
              background="var(--soft)"
              color={problem.color}
            />
            <div>
              <h3>{activity.title}</h3>
              <p>{activity.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
