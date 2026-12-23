import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { badges } from '@/data/members';

const css = `
.badge-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(44%,150px),1fr));gap:16px}
.badge-row li{display:grid;justify-items:center;gap:16px;padding:28px 16px;border-radius:var(--radius);background:var(--soft);font-weight:600;text-align:center}
.badge-row span{display:flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:50%;background:var(--badge);color:#fff}
.badge-row--locked span{background:#dfe8e2;color:var(--mute)}
`;

// locked: grey badges, for a member who has not earned any yet.
export default function BadgeRow({ locked = false }) {
  return (
    <ul className={`badge-row${locked ? ' badge-row--locked' : ''}`}>
      <Style id="badge-row" css={css} />
      {badges.map((badge) => (
        <li key={badge.name}>
          <span style={{ '--badge': badge.color }}>
            <Icon name={locked ? 'lock' : 'medal'} size={locked ? 30 : 40} />
          </span>
          {badge.name}
        </li>
      ))}
    </ul>
  );
}
