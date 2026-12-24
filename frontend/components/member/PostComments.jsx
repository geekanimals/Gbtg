'use client';

import { useState } from 'react';
import AccountForm from '@/components/auth/AccountForm';
import ConfirmButton from '@/components/ui/ConfirmButton';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { api } from '@/lib/api';
import { toDate } from '@/lib/format';
import { levelFor } from '@/lib/levels';
import { useApi } from '@/lib/useApi';
import Writer from './Writer';

const css = `
.post-comments{display:grid;gap:20px;padding:20px;border-radius:16px;background:var(--soft)}
.post-comments li{display:grid;gap:8px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.post-comments li+li{padding-top:18px}
.post-comments__head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:8px 16px}
.post-comments__text{white-space:pre-line;overflow-wrap:anywhere}
`;

const fields = [
  {
    name: 'text',
    label: 'Your comment',
    type: 'textarea',
    required: true,
    minLength: 2,
    maxLength: 1000,
  },
];

// The comments under one post, opened with its button.
export default function PostComments({ postId, settings, canComment, onCount }) {
  const { data, error, reload, setData } = useApi(`/groups/posts/${postId}/comments`);
  const [message, setMessage] = useState(null); // { tone, text }
  const [round, setRound] = useState(0); // a new number empties the form

  const show = (items) => {
    setData({ items });
    onCount(items.filter((item) => item.status === 'approved').length);
  };

  const write = async (values) => {
    setMessage(null);
    const { item } = await api(`/groups/posts/${postId}/comments`, { body: values });
    show([...data.items, item]);
    setRound(round + 1);
    if (item.status === 'pending') {
      setMessage({
        tone: 'good',
        text: 'Thank you. Others will see it after our team has checked it.',
      });
    }
  };

  const remove = async (id) => {
    try {
      await api(`/groups/comments/${id}`, { method: 'DELETE' });
      show(data.items.filter((item) => item.id !== id));
    } catch (problem) {
      setMessage({ tone: 'error', text: problem.message });
    }
  };

  return (
    <div className="post-comments">
      <Style id="post-comments" css={css} />
      {!data && <Loading error={error} onRetry={reload} />}
      {data?.items.length === 0 && <p className="muted">No comments yet.</p>}
      {data?.items.length > 0 && (
        <ul>
          {data.items.map((item) => (
            <li key={item.id}>
              <div className="post-comments__head">
                <Writer
                  name={item.author}
                  organisation={item.organisation}
                  details={[levelFor(settings, item.points), toDate(item.createdAt)]}
                />
                {item.status === 'pending' && <Tag color="var(--united)">Being checked</Tag>}
                {item.status === 'rejected' && <Tag color="var(--red)">Not published</Tag>}
              </div>
              <p className="post-comments__text">{item.text}</p>
              {item.isMine && (
                <div className="actions">
                  <ConfirmButton onConfirm={() => remove(item.id)}>Remove</ConfirmButton>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {message && <Notice tone={message.tone}>{message.text}</Notice>}
      {data && canComment && (
        <AccountForm key={round} fields={fields} submitLabel="Send comment" onSend={write} />
      )}
      {data && !canComment && <p className="muted">Join this group to write a comment.</p>}
    </div>
  );
}
