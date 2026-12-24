'use client';

import { useState } from 'react';
import { ideaKind } from '@/components/ideas/ideaKinds';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { toDateTime } from '@/lib/format';
import { refreshWebsite } from '@/lib/refreshWebsite';
import { useAdminList, without } from '@/lib/useAdminList';
import AdminList, { Facts } from './AdminList';
import SendBack from './SendBack';

const css = `
.idea-check img{max-width:100%;max-height:320px;border-radius:14px;background:var(--soft);object-fit:contain}
`;

const statuses = [
  { value: 'pending', label: 'To check' },
  { value: 'approved', label: 'On the website' },
  { value: 'returned', label: 'Sent back' },
];

export default function IdeasView() {
  const [status, setStatus] = useState('pending');
  const { pages, message, act, send } = useAdminList(`/admin/ideas?status=${status}`);
  const pathOf = (item) => `/admin/ideas/${item.id}/check`;

  const publish = async (item) => {
    const done = await act(
      pathOf(item),
      { body: { approve: true } },
      without(item.id),
      item.kind === 'blog'
        ? 'The blog is in City News. You can edit it under Content, News articles.'
        : `The ${item.kind} is on the website.`,
    );
    if (done) await refreshWebsite().catch(() => {}); // it follows by itself within a minute
  };

  const sendBack = async (item, reason) => {
    await send(pathOf(item), { body: { approve: false, reason } }, without(item.id));
    if (status === 'approved') await refreshWebsite().catch(() => {});
  };

  return (
    <>
      <Style id="idea-check" css={css} />
      <AppTitle title="Ideas" text="Campaigns, solutions and blogs that members wrote." />
      <Chips label="Status" options={statuses} value={status} onChange={setStatus} />
      <AdminList
        pages={pages}
        message={message}
        empty={{ icon: 'lightbulb', title: 'Nothing here' }}
        toRow={(item) => ({
          title: item.title,
          text: [
            item.user?.name || 'Former member',
            problemById[item.problem].shortName,
            toDateTime(item.createdAt),
          ].join(', '),
          end: <Tag>{ideaKind(item.kind).label}</Tag>,
        })}
        renderMore={(item) => (
          <div className="admin-row__stack idea-check">
            {/* eslint-disable-next-line @next/next/no-img-element -- any shape, already small */}
            {item.photo && <img src={item.photo} alt={`Photo for ${item.title}`} />}
            <Facts
              facts={[
                { label: 'Text', value: item.text, isWide: true },
                { label: 'Place', value: item.place },
                { label: 'Help needed', value: item.help },
                { label: 'Organisation', value: item.user?.organisation?.name },
                {
                  label: 'Checked by',
                  value: item.checkedBy && `${item.checkedBy}, ${toDateTime(item.checkedAt)}`,
                },
                { label: 'Reason', value: item.reason, isWide: true },
              ]}
            />
            <SendBack
              approveLabel="Publish"
              sendBackLabel={status === 'approved' ? 'Take it off the website' : 'Send back'}
              onApprove={status === 'pending' ? () => publish(item) : undefined}
              onSendBack={status === 'returned' ? undefined : (reason) => sendBack(item, reason)}
            >
              {status === 'approved' && item.kind !== 'blog' && (
                <Button small variant="line" href={`/ideas/${item.slug}`} target="_blank">
                  See it online
                </Button>
              )}
            </SendBack>
          </div>
        )}
      />
    </>
  );
}
