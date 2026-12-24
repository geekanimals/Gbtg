'use client';

import { useState } from 'react';
import Field from '@/components/forms/Field';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import ConfirmButton from '@/components/ui/ConfirmButton';
import SearchBox from '@/components/ui/SearchBox';
import Tag from '@/components/ui/Tag';
import { toDateTime } from '@/lib/format';
import { useAdminList, withItem, without } from '@/lib/useAdminList';
import { toQuery, useSearch } from '@/lib/useSearch';
import AdminList, { Facts } from './AdminList';

const statuses = [
  { value: 'new', label: 'New', action: 'Mark as new', color: 'var(--united)' },
  { value: 'in-progress', label: 'In progress', action: 'Start work', color: 'var(--water)' },
  { value: 'done', label: 'Done', action: 'Mark as done', color: 'var(--green-strong)' },
  { value: 'closed', label: 'Closed', action: 'Close', color: 'var(--mute)' },
];

export default function RequestsView() {
  const [status, setStatus] = useState('new');
  const [type, setType] = useState('');
  const search = useSearch();
  const query = toQuery({ status, type, search: search.settled });
  const { pages, message, act } = useAdminList(`/admin/requests${query}`);

  const change = (id, body, done) =>
    act(`/admin/requests/${id}`, { method: 'PATCH', body }, withItem, done);

  const addNote = async (event, id) => {
    event.preventDefault();
    const form = event.currentTarget;
    const saved = await change(id, { note: new FormData(form).get('note') });
    if (saved) form.reset();
  };

  return (
    <>
      <AppTitle title="Requests" text="Everything people send through the forms on the website.">
        <Button
          href={`/api/admin/requests.csv${query}`}
          variant="line"
          small
          icon="download"
          download
        >
          Download (Excel)
        </Button>
      </AppTitle>
      <Chips
        label="Status"
        options={[...statuses, { value: '', label: 'All' }]}
        value={status}
        onChange={setStatus}
      />
      <div className="admin-filters">
        <SearchBox
          label="Search requests"
          placeholder="Search by name, email, phone or words"
          value={search.text}
          onChange={search.setText}
        />
        <Field
          isFilter
          label="Form"
          type="select"
          placeholder="All forms"
          options={pages.first?.types || []}
          value={type}
          defaultValue={undefined}
          onChange={(event) => setType(event.target.value)}
        />
      </div>
      <AdminList
        pages={pages}
        message={message}
        empty={{ icon: 'mail', title: 'Nothing here', text: 'New requests show up here.' }}
        toRow={(item) => {
          const now = statuses.find((option) => option.value === item.status);
          return {
            title: item.name || item.title,
            text: `${item.title}, ${toDateTime(item.createdAt)}`,
            end: <Tag color={now.color}>{now.label}</Tag>,
          };
        }}
        renderMore={(item) => (
          <>
            <Facts facts={item.answers} />
            {item.notes.length > 0 && (
              <Facts
                facts={item.notes.map((note) => ({
                  label: `Note by ${note.by}, ${toDateTime(note.at)}`,
                  value: note.text,
                  isWide: true,
                }))}
              />
            )}
            <form className="admin-note" onSubmit={(event) => addNote(event, item.id)}>
              <Field label="Add a note for the team" name="note" maxLength={2000} />
              <Button type="submit" variant="line" small>
                Save note
              </Button>
            </form>
            <div className="actions">
              {statuses
                .filter((option) => option.value !== item.status)
                .map((option) => (
                  <Button
                    key={option.value}
                    small
                    variant={option.value === 'done' ? 'primary' : 'line'}
                    onClick={() =>
                      change(item.id, { status: option.value }, `Moved to “${option.label}”.`)
                    }
                  >
                    {option.action}
                  </Button>
                ))}
              {item.email && (
                <Button href={`mailto:${item.email}`} variant="line" small icon="mail">
                  Write back
                </Button>
              )}
              {item.phone && (
                <Button href={`tel:${item.phone}`} variant="line" small icon="phone">
                  Call
                </Button>
              )}
              <ConfirmButton
                onConfirm={() =>
                  act(
                    `/admin/requests/${item.id}`,
                    { method: 'DELETE' },
                    without(item.id),
                    'Request removed.',
                  )
                }
              >
                Remove
              </ConfirmButton>
            </div>
          </>
        )}
      />
    </>
  );
}
