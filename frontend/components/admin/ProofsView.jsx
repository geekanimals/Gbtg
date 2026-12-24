'use client';

import { useState } from 'react';
import AppTitle from '@/components/layout/AppTitle';
import Chips from '@/components/ui/Chips';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { toDate, toDateTime } from '@/lib/format';
import { useAdminList, without } from '@/lib/useAdminList';
import AdminList, { Facts } from './AdminList';
import SendBack from './SendBack';

const css = `
.proof-check{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:24px;align-items:start}
.proof-check--plain{grid-template-columns:minmax(0,1fr)}
.proof-check__photo{display:block;border-radius:14px;overflow:hidden;background:var(--soft)}
.proof-check__photo img{width:100%;max-height:360px;object-fit:contain}
.proof-check__side{display:grid;gap:18px}
@media(max-width:760px){.proof-check{grid-template-columns:minmax(0,1fr)}}
`;

const statuses = [
  { value: 'pending', label: 'To check' },
  { value: 'approved', label: 'Approved' },
  { value: 'returned', label: 'Sent back' },
];

export default function ProofsView() {
  const [status, setStatus] = useState('pending');
  const { pages, message, act, send } = useAdminList(`/admin/proofs?status=${status}`);
  const pathOf = (id) => `/admin/proofs/${id}/check`;

  const approve = (item) =>
    act(
      pathOf(item.id),
      { body: { approve: true } },
      without(item.id),
      `Approved. ${item.points} points added.`,
    );

  return (
    <>
      <Style id="proof-check" css={css} />
      <AppTitle title="Task checks" text="Approve or send back the proof members post." />
      <Chips label="Status" options={statuses} value={status} onChange={setStatus} />
      <AdminList
        pages={pages}
        message={message}
        empty={{
          icon: 'circle-check',
          title: 'Nothing here',
          text: 'Photos and places from members are listed here.',
        }}
        toRow={(item) => ({
          title: item.taskTitle,
          text: [item.user?.name || 'Former member', item.place, toDateTime(item.createdAt)].join(
            ', ',
          ),
          end: <Tag>{item.points} points</Tag>,
        })}
        renderMore={(item) => (
          <div className={`proof-check${item.hasPhoto ? '' : ' proof-check--plain'}`}>
            {item.hasPhoto && (
              <a
                className="proof-check__photo"
                href={`/api/admin/proofs/${item.id}/photo`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- private photo, only for the team */}
                <img
                  src={`/api/admin/proofs/${item.id}/photo`}
                  alt={`Proof for ${item.taskTitle}`}
                  loading="lazy"
                />
              </a>
            )}
            <div className="proof-check__side">
              <Facts
                facts={[
                  { label: 'Where', value: item.place },
                  { label: 'When', value: toDate(item.doneOn) },
                  { label: 'Sector or area', value: item.user?.area },
                  { label: 'Photo', value: item.hasPhoto ? '' : 'Not needed for this task' },
                  { label: 'Note', value: item.note, isWide: true },
                  {
                    label: 'Checked by',
                    value: item.checkedBy && `${item.checkedBy}, ${toDateTime(item.checkedAt)}`,
                  },
                  { label: 'Reason', value: item.reason, isWide: true },
                ]}
              />
              <SendBack
                approveLabel="Approve"
                sendBackLabel={status === 'approved' ? 'Take back the approval' : 'Send back'}
                onApprove={status === 'pending' ? () => approve(item) : undefined}
                onSendBack={
                  status === 'returned'
                    ? undefined
                    : (reason) =>
                        send(
                          pathOf(item.id),
                          { body: { approve: false, reason } },
                          without(item.id),
                        )
                }
              />
            </div>
          </div>
        )}
      />
    </>
  );
}
