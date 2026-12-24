import RequestForm from '@/components/forms/RequestForm';
import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';
import { hasEnded } from '@/lib/events';

const css = `
.event-ended{display:grid;gap:18px;justify-items:start}
.event-ended p{padding:11px 20px;border-radius:999px;background:var(--soft);font-size:15px;font-weight:500;color:var(--mute)}
`;

// A note when the event is over, the RSVP form while it is still to come.
export default function EventAction({ event }) {
  if (hasEnded(event)) {
    return (
      <div className="event-ended">
        <Style id="event-ended" css={css} />
        <p>This event has ended</p>
        <Button href="/events">See all events</Button>
      </div>
    );
  }
  return (
    <div className="form-panel form-panel--soft">
      <RequestForm
        path={`/events/${event.slug}/rsvp`}
        subject={`RSVP: ${event.title}`}
        thanks={{
          title: 'Your place is saved.',
          text: 'See you there. Please come a little early.',
        }}
        submitLabel="Save my place"
        fields={[
          { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
          { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
          { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
          { name: 'organisation', label: 'Organisation', autoComplete: 'organization' },
        ]}
      />
    </div>
  );
}
