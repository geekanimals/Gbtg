import MeetingList from '@/components/city-os/MeetingList';
import MissionSteps from '@/components/city-os/MissionSteps';
import AppTitle from '@/components/layout/AppTitle';
import Icon from '@/components/ui/Icon';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import TickList from '@/components/ui/TickList';
import { getCityOsPage, getCouncilMembers, getMeetings } from '@/lib/content';

export const metadata = { title: 'City Transformation Council' };

const css = `
.capacities{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px}
.capacities li{display:flex;align-items:center;gap:14px;padding:18px;border-radius:14px;background:var(--mint)}
.capacities svg{flex:none;color:var(--green)}
.capacities b{display:block;font-weight:600}
.capacities span{font-size:14px;color:var(--mute)}
`;

export default async function CouncilPage() {
  const [members, allMeetings, council] = await Promise.all([
    getCouncilMembers(),
    getMeetings(),
    getCityOsPage(),
  ]);
  const meetings = allMeetings.filter((meeting) => meeting.group === 'council');
  return (
    <>
      <Style id="council" layer="page" css={css} />
      <AppTitle
        title="City Transformation Council"
        text="15 to 18 people who bring what the city needs. No chairman, and no seat can be bought."
      />
      <Panel title="Eight capacities, one circle">
        <ul className="capacities">
          {council.capacities.map((capacity) => (
            <li key={capacity.title}>
              <Icon name={capacity.icon} size={24} />
              <div>
                <b>{capacity.title}</b>
                <span>{capacity.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
      <div className="grid-2">
        <Panel title="Principles">
          <TickList items={council.principles} />
        </Panel>
        <Panel title="First decisions">
          <RowList
            rows={council.decisions.map((decision) => ({
              icon: 'scale',
              title: decision.title,
              text: decision.text,
              end: <Tag color="var(--united)">Open</Tag>,
            }))}
          />
          {members.length === 0 && (
            <p className="muted">Members and the first meeting date will be announced here.</p>
          )}
        </Panel>
      </div>
      {members.length > 0 && (
        <Panel title="Members">
          <RowList
            rows={members.map((member) => ({
              icon: 'user',
              title: member.name,
              text: member.interests
                ? `${member.capacity}. Declared interests: ${member.interests}`
                : member.capacity,
            }))}
          />
        </Panel>
      )}
      {meetings.length > 0 && (
        <Panel title="Meetings">
          <MeetingList meetings={meetings} />
        </Panel>
      )}
      <Panel title="Path for every mission">
        <MissionSteps />
      </Panel>
    </>
  );
}
