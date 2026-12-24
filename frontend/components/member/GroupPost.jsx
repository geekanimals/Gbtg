'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { toDate } from '@/lib/format';
import { levelFor } from '@/lib/levels';
import PostComments from './PostComments';
import Writer from './Writer';

const css = `
.group-post{display:grid;gap:16px}
.group-post__head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:10px 16px}
.group-post__text{white-space:pre-line;overflow-wrap:anywhere}
.group-post__photo{width:100%;max-height:460px;border-radius:16px;background:var(--soft);object-fit:contain}
.group-post__file{display:flex;align-items:center;gap:12px;padding:14px 18px;border:1px solid var(--line);border-radius:14px;font-weight:500;overflow-wrap:anywhere}
.group-post__file:hover{border-color:var(--green-strong)}
.group-post__file svg{flex:none;color:var(--green)}
`;

const states = {
  pending: ['Being checked', 'var(--united)'],
  rejected: ['Not published', 'var(--red)'],
};

export default function GroupPost({ post, settings, canComment, onRemove }) {
  const [isOpen, setIsOpen] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [state, color] = states[post.status] || [];

  return (
    <article className="group-post">
      <Style id="group-post" css={css} />
      <div className="group-post__head">
        <Writer
          name={post.author}
          organisation={post.organisation}
          details={[levelFor(settings, post.points), toDate(post.createdAt), post.place]}
        />
        {state && <Tag color={color}>{state}</Tag>}
      </div>
      <p className="group-post__text">{post.text}</p>
      {post.file?.kind === 'photo' && (
        // eslint-disable-next-line @next/next/no-img-element -- any shape, already small
        <img
          className="group-post__photo"
          src={post.file.url}
          alt={`Photo from ${post.author}`}
          loading="lazy"
        />
      )}
      {post.file?.kind === 'pdf' && (
        <a
          className="group-post__file"
          href={post.file.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="file-text" />
          {post.file.name}
        </a>
      )}
      <div className="actions">
        {post.status === 'approved' && (
          <Button variant="line" small onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
            {comments === 0 ? 'Comment' : `Comments (${comments})`}
          </Button>
        )}
        {post.isMine && <ConfirmButton onConfirm={onRemove}>Remove</ConfirmButton>}
      </div>
      {isOpen && (
        <PostComments
          postId={post.id}
          settings={settings}
          canComment={canComment}
          onCount={setComments}
        />
      )}
    </article>
  );
}
