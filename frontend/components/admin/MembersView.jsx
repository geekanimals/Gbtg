'use client';

import { useState } from 'react';
import Field from '@/components/forms/Field';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import ConfirmButton from '@/components/ui/ConfirmButton';
import SearchBox from '@/components/ui/SearchBox';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { toDate } from '@/lib/format';
import { useAdminList, withItem, without } from '@/lib/useAdminList';
import { toQuery, useSearch } from '@/lib/useSearch';
import AdminList, { Facts } from './AdminList';
import SendBack from './SendBack';

const roles = [
  { value: 'member', label: 'Member' },
  { value: 'editor', label: 'Editor: content and checks' },
  { value: 'admin', label: 'Admin: everything' },
];

const views = [
  { value: '', label: 'Everyone' },
  { value: 'pending', label: 'Organisations to verify' },
  { value: 'verified', label: 'Verified organisations' },
];

// After a decision the entry shows the new state, or leaves a list of others.
const withDecision = (id, status, show) => (items) =>
  show
    ? items.filter((item) => item.id !== id)
    : items.map((item) => (item.id === id ? { ...item, organisationStatus: status } : item));

export default function MembersView({ startsWith }) {
  const search = useSearch();
  const [show, setShow] = useState(startsWith);
  const { pages, message, act, send } = useAdminList(
    `/admin/members${toQuery({ search: search.settled, organisation: show })}`,
  );
  const change = (item, body, done) =>
    act(`/admin/members/${item.id}`, { method: 'PATCH', body }, withItem, done);

  const pathOf = (item) => `/admin/members/${item.id}/organisation`;
  const verify = (item) =>
    act(
      pathOf(item),
      { body: { approve: true } },
      withDecision(item.id, 'verified', show),
      `${item.organisation.name} is verified.`,
    );
  const sendBack = (item, reason) =>
    send(
      pathOf(item),
      { body: { approve: false, reason } },
      withDecision(item.id, 'returned', show),
    );

  return (
    <>
      <AppTitle title="Members" text="Everyone with an account, and who may use this panel." />
      <div className="admin-filters">
        <SearchBox
          label="Search members"
          placeholder="Search by name, email, phone or area"
          value={search.text}
          onChange={search.setText}
        />
        <Chips label="Show" options={views} value={show} onChange={setShow} />
      </div>
      <AdminList
        pages={pages}
        message={message}
        empty={{ icon: 'users', title: 'No members found' }}
        toRow={(item) => ({
          title: item.name,
          text: [item.email, item.area].filter(Boolean).join(', '),
          end: (
            <>
              {item.blocked && <Tag color="var(--red)">Blocked</Tag>}
              {item.organisationStatus === 'pending' && <Tag color="var(--united)">To verify</Tag>}
              {item.organisationStatus === 'verified' && (
                <Tag color="var(--green-strong)">{item.organisation.name}</Tag>
              )}
              {item.role !== 'member' && (
                <Tag color="var(--water)">{item.role === 'admin' ? 'Admin' : 'Editor'}</Tag>
              )}
              <Tag>{item.points} points</Tag>
            </>
          ),
        })}
        renderMore={(item) => (
          <>
            <Facts
              facts={[
                { label: 'Phone', value: item.phone },
                { label: 'From', value: item.from },
                { label: 'Joined', value: toDate(item.joinedAt) },
                { label: 'Email', value: item.emailVerified ? 'Confirmed' : 'Not confirmed yet' },
                {
                  label: 'Groups',
                  value: item.groups.map((id) => problemById[id].shortName).join(', '),
                },
              ]}
            />
            {item.organisation && (
              <>
                <Facts
                  facts={[
                    { label: 'Organisation', value: item.organisation.name },
                    { label: 'Role there', value: item.organisation.title },
                    { label: 'Website', value: item.organisation.website },
                    { label: 'What it does', value: item.organisation.about, isWide: true },
                    { label: 'Sent back because', value: item.organisationReason, isWide: true },
                  ]}
                />
                <SendBack
                  approveLabel="Verify this organisation"
                  sendBackLabel={item.organisationStatus === 'verified' ? 'Take back' : 'Send back'}
                  onApprove={item.organisationStatus === 'pending' ? () => verify(item) : undefined}
                  onSendBack={
                    item.organisationStatus === 'returned'
                      ? undefined
                      : (reason) => sendBack(item, reason)
                  }
                />
              </>
            )}
            <div style={{ maxWidth: 360 }}>
              <Field
                key={item.role}
                label="Role"
                type="select"
                required
                options={roles}
                defaultValue={item.role}
                onChange={(event) =>
                  change(item, { role: event.target.value }, `The role of ${item.name} is changed.`)
                }
              />
            </div>
            <div className="actions">
              {item.blocked ? (
                <Button
                  variant="line"
                  small
                  onClick={() => change(item, { blocked: false }, `${item.name} can log in again.`)}
                >
                  Unblock
                </Button>
              ) : (
                <ConfirmButton
                  question="Yes, block"
                  onConfirm={() =>
                    change(item, { blocked: true }, `${item.name} is blocked and logged out.`)
                  }
                >
                  Block
                </ConfirmButton>
              )}
              <ConfirmButton
                question="Yes, remove with all photos and posts"
                onConfirm={() =>
                  act(
                    `/admin/members/${item.id}`,
                    { method: 'DELETE' },
                    without(item.id),
                    `${item.name} is removed.`,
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
