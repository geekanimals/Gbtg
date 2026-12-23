import AppTitle from '@/components/layout/AppTitle';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Tag from '@/components/ui/Tag';
import { events } from '@/data/events';
import { problemById } from '@/data/problems';
import { hasEnded } from '@/lib/events';

export const metadata = { title: 'Admin: events' };

export default function AdminEventsPage() {
  return (
    <>
      <AppTitle
        title="Events and RSVPs"
        text="Creating events and seeing RSVPs needs the backend. Until then, events are added in data/events.js."
      />
      <Panel title="All events">
        <RowList
          rows={events.map((event) => ({
            icon: 'calendar',
            color: problemById[event.problem].color,
            title: event.title,
            text: `${event.dateLabel}, ${event.place}`,
            href: `/events/${event.slug}`,
            end: hasEnded(event) ? <Tag color="var(--mute)">Ended</Tag> : <Tag>Upcoming</Tag>,
          }))}
        />
      </Panel>
    </>
  );
}
