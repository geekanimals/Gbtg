'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';
import { api, hasBackend } from '@/lib/api';
import { usePages } from '@/lib/useApi';
import GroupPost from './GroupPost';

const css = `
.group-posts>li{padding:26px 0;border-top:1px solid var(--line)}
.group-posts>li:first-child{padding-top:6px;border-top:0}
.group-posts>li:last-child{padding-bottom:0}
`;

// The posts of a group, or only those with a photo or file.
export default function GroupPosts({ problem, isInside, onlyFiles, settings }) {
  const path = `/groups/${problem.id}/posts${onlyFiles ? '?only=files' : ''}`;
  const { items, setItems, error, hasMore, isLoading, loadMore, reload } = usePages(
    hasBackend ? path : null,
  );
  const [problemFound, setProblemFound] = useState('');

  const remove = async (id) => {
    setProblemFound('');
    try {
      await api(`/groups/posts/${id}`, { method: 'DELETE' });
      setItems(items.filter((post) => post.id !== id));
    } catch (problemWithIt) {
      setProblemFound(problemWithIt.message);
    }
  };

  return (
    <>
      <Style id="group-posts" css={css} />
      {problemFound && <Notice tone="error">{problemFound}</Notice>}
      {hasBackend && !items && <Loading error={error} onRetry={reload} />}
      {(!hasBackend || items?.length === 0) && (
        <EmptyState
          icon={onlyFiles ? 'image' : 'message-circle'}
          title={onlyFiles ? 'No photos or files yet' : 'No posts here yet'}
          text="Posts from members appear here after each one is checked."
        />
      )}
      {items?.length > 0 && (
        <ul className="group-posts">
          {items.map((post) => (
            <li key={post.id}>
              <GroupPost
                post={post}
                settings={settings}
                canComment={isInside}
                onRemove={() => remove(post.id)}
              />
            </li>
          ))}
        </ul>
      )}
      {hasMore && (
        <div className="actions">
          <Button variant="line" onClick={loadMore} disabled={isLoading}>
            Show older posts
          </Button>
        </div>
      )}
    </>
  );
}
