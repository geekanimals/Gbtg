'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import { api } from '@/lib/api';
import { useApi } from '@/lib/useApi';

// Events the member has a place at.
export default function MyEvents() {
  const { data, error, reload, setData } = useApi('/me/events');
  const [problem, setProblem] = useState('');
  const coming = data?.items.filter((event) => !event.isOver);

  const giveBack = async (id) => {
    setProblem('');
    try {
      await api(`/me/events/${id}`, { method: 'DELETE' });
      setData({ items: data.items.filter((event) => event.id !== id) });
    } catch (found) {
      setProblem(found.message);
    }
  };

  return (
    <Panel title="My events" linkLabel="All events" linkHref="/events">
      {problem && <Notice tone="error">{problem}</Notice>}
      {!data && <Loading error={error} onRetry={reload} />}
      {coming?.length === 0 && (
        <EmptyState
          icon="calendar"
          title="No place saved yet"
          text="Events you sign up for are listed here."
        >
          <Button href="/events" variant="line">
            See the events
          </Button>
        </EmptyState>
      )}
      {coming?.length > 0 && (
        <RowList
          rows={coming.map((event) => ({
            key: event.id,
            icon: 'calendar',
            title: event.title,
            text: [event.dateLabel, event.timeLabel, event.place].filter(Boolean).join(', '),
            end: (
              <ConfirmButton
                question="Yes, give it back"
                aria-label={`Give back my place at ${event.title}`}
                onConfirm={() => giveBack(event.id)}
              >
                Give back
              </ConfirmButton>
            ),
          }))}
        />
      )}
    </Panel>
  );
}
