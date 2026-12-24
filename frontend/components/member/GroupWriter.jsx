'use client';

import { useState } from 'react';
import Field from '@/components/forms/Field';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { api, hasBackend } from '@/lib/api';
import { toFormData } from '@/lib/toFormData';
import EmailCheckNotice from './EmailCheckNotice';
import { useMember } from './MemberProvider';

const css = `
.group-writer{display:grid;gap:16px}
.group-writer input[type=file]{padding:8px;font-size:14px}
.group-writer ::file-selector-button{min-height:34px;margin-right:14px;padding:6px 16px;border:0;border-radius:999px;background:var(--mint);font:inherit;font-weight:500;color:var(--green-strong);cursor:pointer}
`;

// Joining, leaving and writing a post.
export default function GroupWriter({ problem, isInside, onPosted }) {
  const { user, setUser } = useMember();
  const [message, setMessage] = useState(null); // { tone, text }
  const [isSending, setIsSending] = useState(false);

  const act = async (work) => {
    setMessage(null);
    setIsSending(true);
    try {
      await work();
    } catch (error) {
      setMessage({ tone: 'error', text: error.message });
    }
    setIsSending(false);
  };

  const changeMembership = (method) =>
    act(async () => {
      const answer = await api(`/groups/${problem.id}/membership`, { method });
      setUser({ ...user, ...answer.user });
    });

  const write = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    return act(async () => {
      await api(`/groups/${problem.id}/posts`, { body: await toFormData(values) });
      form.reset();
      setMessage({
        tone: 'good',
        text: 'Thank you. Others will see your post after our team has checked it.',
      });
      onPosted();
    });
  };

  return (
    <Panel title={isInside ? 'Write to the group' : 'Join this group'}>
      <Style id="group-writer" css={css} />
      {message && <Notice tone={message.tone}>{message.text}</Notice>}
      {!user && (
        <>
          <p className="muted">Members of the group can write here.</p>
          <div className="actions">
            <Button href={`/signup?problem=${problem.id}`}>Join this group</Button>
            {hasBackend && (
              <Button href={`/login?next=/groups/${problem.slug}`} variant="line">
                Log in
              </Button>
            )}
          </div>
        </>
      )}
      {user && !isInside && (
        <>
          <p className="muted">Join to share what you see near you.</p>
          <div className="actions">
            <Button onClick={() => changeMembership('PUT')} disabled={isSending}>
              Join this group
            </Button>
          </div>
        </>
      )}
      {isInside && (
        <>
          <EmailCheckNotice />
          <form className="group-writer" onSubmit={write}>
            <Field
              label="Your post"
              name="text"
              type="textarea"
              required
              minLength={5}
              maxLength={2000}
              placeholder="What did you see, and what would help?"
            />
            <Field label="Place" name="place" placeholder="Street, sector or landmark" />
            <Field
              label="Photo or PDF"
              name="file"
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
            />
            <div className="actions">
              <Button type="submit" disabled={isSending}>
                {isSending ? 'Sending…' : 'Post'}
              </Button>
              <Button
                variant="line"
                onClick={() => changeMembership('DELETE')}
                disabled={isSending}
              >
                Leave the group
              </Button>
            </div>
          </form>
        </>
      )}
    </Panel>
  );
}
