import EventCard from '@/components/sections/EventCard';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { site } from '@/data/site';
import { upcomingEvents } from '@/lib/events';

export default function UpcomingEvents() {
  const events = upcomingEvents();
  if (events.length === 0) {
    return (
      <EmptyState
        icon="calendar"
        title="No events on the calendar yet"
        text="Write to us and we will tell you when the next one opens."
      >
        <Button href={`mailto:${site.email}?subject=Tell me about the next event`} icon="mail">
          Tell me first
        </Button>
      </EmptyState>
    );
  }
  return (
    <div className="grid-3">
      {events.map((event) => (
        <EventCard key={event.slug} event={event} />
      ))}
    </div>
  );
}
