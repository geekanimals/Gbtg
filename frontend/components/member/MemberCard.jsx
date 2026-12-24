'use client';

import Brand from '@/components/layout/Brand';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { toDate } from '@/lib/format';
import { levelFor } from '@/lib/levels';
import { useMember } from './MemberProvider';

const css = `
.member-card{display:grid;grid-template-columns:minmax(0,1fr);gap:26px;max-width:440px;padding:26px;border-radius:22px;background:var(--deep);color:#fff}
.member-card b{display:block;font-size:24px;line-height:1.25;overflow-wrap:anywhere}
.member-card dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.member-card dt{font-size:13px;color:rgba(255,255,255,.75)}
.member-card dd{margin:0;font-weight:500;overflow-wrap:anywhere}
`;

// Shown at local businesses that have an offer for members.
export default function MemberCard({ settings }) {
  const { user } = useMember();
  const facts = [
    ['Level', levelFor(settings, user.points)],
    ['Member since', toDate(user.joinedAt)],
    ['Number', user.id.slice(-6).toUpperCase()],
  ];
  return (
    <Panel title="My member card" linkLabel="Offers for members" linkHref="/businesses">
      <Style id="member-card" css={css} />
      <p className="muted">Show it at local businesses that have an offer for members.</p>
      <div className="member-card">
        <Brand light />
        <b>{user.name}</b>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="actions">
        <Button href="/businesses" variant="line" small>
          See the offers
        </Button>
      </div>
    </Panel>
  );
}
