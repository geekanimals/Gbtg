import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { badges } from '@/data/members';

const css = `
.badge-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(44%,150px),1fr));gap:16px}
.badge-row li{display:grid;justify-items:center;gap:16px;padding:28px 16px;border-radius:var(--radius);background:var(--soft);font-weight:600;text-align:center}
.badge-row span{display:flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:50%;background:var(--badge);color:#fff}
.badge-row__locked span{background:#dfe8e2;color:var(--mute)}
.badge-row small{margin-top:-10px;font-size:14px;font-weight:400;color:var(--mute)}
`;

// settings: from getSettings(). Each badge also gives a level.
// points: the member's points; badges above them are locked. Without it all are shown as they look.
export default function BadgeRow({ settings, points }) {
  return (
    <ul className="badge-row">
      <Style id="badge-row" css={css} />
      {badges.map((badge, index) => {
        const level = settings.badges[index];
        const isLocked = points !== undefined && !(level && points >= level.points);
        return (
          <li key={badge.name} className={isLocked ? 'badge-row__locked' : undefined}>
            <span style={{ '--badge': badge.color }}>
              <Icon name={isLocked ? 'lock' : 'medal'} size={isLocked ? 30 : 40} />
            </span>
            {level?.name || badge.name}
            {level && (
              <small>
                {level.level}, {level.points} points
              </small>
            )}
          </li>
        );
      })}
    </ul>
  );
}
