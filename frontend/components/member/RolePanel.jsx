'use client';

import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import TickList from '@/components/ui/TickList';
import { useMember } from './MemberProvider';

const css = `
.role-panel{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:24px 32px}
.role-panel>div{display:grid;gap:14px;align-content:start}
.role-panel h3{font-size:16px;letter-spacing:0}
.role-panel__first{padding:20px 22px;border-radius:16px;background:var(--mint)}
`;

export const organisationStates = {
  none: ['Not added yet', 'var(--mute)'],
  pending: ['Being checked', 'var(--united)'],
  verified: ['Verified', 'var(--green-strong)'],
  returned: ['Needs a change', 'var(--red)'],
};

// The part of the dashboard that fits who the member is: a resident, an NGO, a company, a
// government office... The words come from "Kinds of partners" in the admin panel.
export default function RolePanel({ groups }) {
  const { user } = useMember();
  const role = groups.find((group) => group.name === user.from);

  if (!role) {
    return (
      <Panel title="Tell us who you are">
        <p className="muted">
          Are you a resident, an NGO, a company or a government office? Then we can show what fits
          you.
        </p>
        <div className="actions">
          <Button href="/profile" small>
            Complete my profile
          </Button>
        </div>
      </Panel>
    );
  }

  const isResident = role.slug === 'residents';
  const [state, color] = organisationStates[user.organisationStatus];
  return (
    <Panel
      title={isResident ? 'For residents' : `For you: ${role.name}`}
      linkLabel="More about this"
      linkHref={`/partners/${role.slug}`}
    >
      <Style id="role-panel" css={css} />
      <p className="role-panel__first">
        <b>First step:</b> {role.firstStep}
      </p>
      <div className="role-panel">
        <div>
          <h3>What you can give</h3>
          <TickList items={role.gives} color={role.color} />
        </div>
        <div>
          <h3>What you get</h3>
          <TickList items={role.gets} color={role.color} />
        </div>
        {!isResident && (
          <div>
            <h3>My organisation</h3>
            <p>{user.organisation?.name || 'Tell us who you speak for.'}</p>
            <Tag color={color}>{state}</Tag>
          </div>
        )}
      </div>
      <div className="actions">
        {!isResident && (
          <Button href="/organisation" small variant={user.organisation ? 'line' : 'primary'}>
            {user.organisation ? 'Open my organisation' : 'Add my organisation'}
          </Button>
        )}
        {!isResident && (
          <Button href="/city-os/gateway" small variant="line">
            Ask for a seat at a table
          </Button>
        )}
        <Button href="/my-ideas" small variant="line">
          Start a campaign
        </Button>
      </div>
    </Panel>
  );
}
