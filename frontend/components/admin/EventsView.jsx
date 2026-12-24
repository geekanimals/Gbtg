'use client';

import { useState } from 'react';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import { toDateTime } from '@/lib/format';
import { useApi } from '@/lib/useApi';
import { useAdminList, without } from '@/lib/useAdminList';
import AdminList from './AdminList';
import { useAdmin } from './AdminFrame';

function Seats({ event, onClose }) {
  const { pages, message, act } = useAdminList(`/admin/rsvps/${event.slug}`);
  return (
    <>
      <AppTitle title={event.title} text="People who saved a place.">
        <div className="actions">
          <Button
            href={`/api/admin/rsvps/${event.slug}/list.csv`}
            variant="line"
            small
            icon="download"
            download
          >
            Download (Excel)
          </Button>
          <Button variant="line" small onClick={onClose}>
            All events
          </Button>
        </div>
      </AppTitle>
      <AdminList
        pages={pages}
        message={message}
        empty={{ icon: 'users', title: 'Nobody has saved a place yet' }}
        toRow={(item) => ({
          title: item.name,
          text: [item.email, item.phone, item.organisation, toDateTime(item.createdAt)]
            .filter(Boolean)
            .join(', '),
          end: (
            <ConfirmButton
              onConfirm={() =>
                act(
                  `/admin/rsvps/${event.slug}/${item.id}`,
                  { method: 'DELETE' },
                  without(item.id),
                  `${item.name} is off the list.`,
                )
              }
            >
              Remove
            </ConfirmButton>
          ),
        })}
      />
    </>
  );
}

export default function EventsView() {
  const { base } = useAdmin();
  const events = useApi('/admin/content/events');
  const seats = useApi('/admin/rsvps');
  const [open, setOpen] = useState(null);

  const close = () => {
    setOpen(null);
    seats.reload();
  };
  if (open) return <Seats event={open} onClose={close} />;

  const isReady = events.data && seats.data;
  return (
    <>
      <AppTitle title="Event seats" text="Who is coming to which event.">
        <Button href={`${base}/content/events/new`} small icon="plus">
          Add an event
        </Button>
      </AppTitle>
      <AdminList
        pages={{
          items: isReady ? events.data.items : null,
          error: events.error || seats.error,
          reload: () => {
            events.reload();
            seats.reload();
          },
        }}
        empty={{ icon: 'calendar', title: 'No events yet' }}
        toRow={(event) => ({
          title: event.title,
          text: `${seats.data.counts[event.slug] || 0} seats taken`,
          end: (
            <>
              <Button variant="line" small onClick={() => setOpen(event)}>
                See the list
              </Button>
              <Button href={`${base}/content/events/${event.id}`} variant="line" small>
                Edit
              </Button>
            </>
          ),
        })}
      />
    </>
  );
}
