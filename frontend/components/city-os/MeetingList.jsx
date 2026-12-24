import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { toDateTime } from '@/lib/format';

const css = `
.meeting-list{display:grid;gap:14px}
.meeting-list li.meeting{display:grid;gap:12px;padding:22px;border-radius:14px;background:var(--mint)}
.meeting-list h3{font-size:18px}
.meeting-list h4{font-size:15px}
`;

export default function MeetingList({ meetings, color }) {
  return (
    <ul className="meeting-list">
      <Style id="meeting-list" css={css} />
      {meetings.map((meeting) => (
        <li className="meeting" key={meeting.slug}>
          <div>
            <h3>{meeting.title}</h3>
            <p className="muted">
              {[toDateTime(meeting.date), meeting.place].filter(Boolean).join(', ')}
            </p>
          </div>
          {meeting.agenda.length > 0 && (
            <>
              <h4>Agenda</h4>
              <TickList items={meeting.agenda} color={color} />
            </>
          )}
          {meeting.decisions.length > 0 && (
            <>
              <h4>Decisions</h4>
              <TickList items={meeting.decisions} color={color} />
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
