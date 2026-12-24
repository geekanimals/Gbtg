import EventCard from '@/components/sections/EventCard';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { getEvents, getSite } from '@/lib/content';
import { hasEnded } from '@/lib/events';

export default async function UpcomingEvents() {
  const site = await getSite();
  // The list is newest first; here the next event comes first.
  const events = (await getEvents()).filter((event) => !hasEnded(event)).reverse();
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
