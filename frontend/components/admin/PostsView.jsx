'use client';

import { useState } from 'react';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import Style from '@/components/ui/Style';
import Tabs from '@/components/ui/Tabs';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { toDateTime } from '@/lib/format';
import { useApi } from '@/lib/useApi';
import { useAdminList, without } from '@/lib/useAdminList';
import AdminList, { Facts } from './AdminList';

const css = `
.post-check__photo{max-width:100%;max-height:320px;border-radius:14px;background:var(--soft);object-fit:contain}
`;

const statuses = [
  { value: 'pending', label: 'To check' },
  { value: 'approved', label: 'On the website' },
  { value: 'rejected', label: 'Not published' },
];

const shorten = (text) => (text.length > 90 ? `${text.slice(0, 90)}…` : text);

export default function PostsView() {
  const [kind, setKind] = useState('posts'); // posts | comments
  const [status, setStatus] = useState('pending');
  const { data: waiting, reload } = useApi('/admin/overview');
  const { pages, message, act } = useAdminList(`/admin/${kind}?status=${status}`);
  const one = kind === 'posts' ? 'post' : 'comment';
  const groupOf = (item) => problemById[item.group || item.post?.group];
  const count = (number) => (number > 0 ? ` (${number})` : '');

  const decide = async (item, approve) => {
    await act(
      `/admin/${kind}/${item.id}/check`,
      { body: { approve } },
      without(item.id),
      approve ? `The ${one} is on the website.` : `The ${one} is not published.`,
    );
    reload();
  };

  return (
    <>
      <Style id="post-check" css={css} />
      <AppTitle title="Group posts" text="Posts and comments go online after you check them." />
      <Tabs
        label="Kind"
        options={[
          { value: 'posts', label: `Posts${count(waiting?.posts)}` },
          { value: 'comments', label: `Comments${count(waiting?.comments)}` },
        ]}
        value={kind}
        onChange={setKind}
      />
      <Chips label="Status" options={statuses} value={status} onChange={setStatus} />
      <AdminList
        pages={pages}
        message={message}
        empty={{ icon: 'message-circle', title: 'Nothing here' }}
        toRow={(item) => ({
          title: shorten(item.text),
          text: [item.user?.name || 'Former member', toDateTime(item.createdAt), item.place]
            .filter(Boolean)
            .join(', '),
          end: (
            <>
              {item.file?.url && <Tag>{item.file.kind === 'pdf' ? 'PDF' : 'Photo'}</Tag>}
              {groupOf(item) && <Tag color={groupOf(item).color}>{groupOf(item).group}</Tag>}
            </>
          ),
        })}
        renderMore={(item) => (
          <>
            {item.file?.kind === 'photo' && (
              // eslint-disable-next-line @next/next/no-img-element -- any shape, already small
              <img className="post-check__photo" src={item.file.url} alt="Photo with this post" />
            )}
            <Facts
              facts={[
                { label: `The whole ${one}`, value: item.text, isWide: true },
                { label: 'Written under the post', value: item.post?.text, isWide: true },
              ]}
            />
            <div className="actions">
              {item.file?.kind === 'pdf' && (
                <Button variant="line" small href={item.file.url} target="_blank">
                  Open the PDF
                </Button>
              )}
              {status !== 'approved' && (
                <Button small onClick={() => decide(item, true)}>
                  Publish
                </Button>
              )}
              {status !== 'rejected' && (
                <Button variant="line" small onClick={() => decide(item, false)}>
                  {status === 'approved' ? 'Take it off the website' : 'Do not publish'}
                </Button>
              )}
            </div>
          </>
        )}
      />
    </>
  );
}
