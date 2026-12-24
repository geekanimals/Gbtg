'use client';

import { useState } from 'react';
import { ideaKind, ideaKinds } from '@/components/ideas/ideaKinds';
import Button from '@/components/ui/Button';
import Chips from '@/components/ui/Chips';
import ConfirmButton from '@/components/ui/ConfirmButton';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { api } from '@/lib/api';
import { toDate } from '@/lib/format';
import { usePages } from '@/lib/useApi';
import EmailCheckNotice from './EmailCheckNotice';
import IdeaForm from './IdeaForm';

const css = `
.my-ideas{display:grid}
.my-ideas li{display:grid;gap:12px;padding:22px 0;border-top:1px solid var(--line)}
.my-ideas li:first-child{padding-top:0;border-top:0}
.my-ideas li:last-child{padding-bottom:0}
.my-ideas__head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:10px 16px}
.my-ideas small{display:block;font-size:14px;color:var(--mute)}
.my-ideas__form{display:grid;gap:22px;max-width:760px}
`;

const states = {
  pending: ['Being checked', 'var(--united)'],
  approved: ['Online', 'var(--green-strong)'],
  returned: ['Needs a change', 'var(--red)'],
};

export default function IdeasView() {
  const { items, setItems, error, hasMore, isLoading, loadMore, reload } =
    usePages('/me/ideas?limit=20');
  const [writing, setWriting] = useState(null); // null, { kind } or { kind, idea }
  const [message, setMessage] = useState(null); // { tone, text }

  const open = (next) => {
    setMessage(null);
    setWriting(next);
  };

  const saved = (item) => {
    setItems([item, ...items.filter((other) => other.id !== item.id)]);
    setWriting(null);
    setMessage({ tone: 'good', text: 'Thank you. Our team reads it before it goes online.' });
  };

  const remove = async (item) => {
    setMessage(null);
    try {
      await api(`/me/ideas/${item.id}`, { method: 'DELETE' });
      setItems(items.filter((other) => other.id !== item.id));
    } catch (problem) {
      setMessage({ tone: 'error', text: problem.message });
    }
  };

  if (!items) {
    return (
      <Panel>
        <Loading error={error} onRetry={reload} />
      </Panel>
    );
  }

  return (
    <>
      <Style id="my-ideas" css={css} />
      <EmailCheckNotice />
      {message && <Notice tone={message.tone}>{message.text}</Notice>}
      {writing ? (
        <Panel title={writing.idea ? `Change: ${writing.idea.title}` : 'Write something new'}>
          <div className="my-ideas__form">
            {!writing.idea && (
              <Chips
                label="What is it"
                options={ideaKinds}
                value={writing.kind}
                onChange={(kind) => setWriting({ kind })}
              />
            )}
            <p className="muted">{ideaKind(writing.kind).note}.</p>
            <IdeaForm key={writing.kind} kind={writing.kind} idea={writing.idea} onSaved={saved} />
            <Button variant="line" full onClick={() => setWriting(null)}>
              Cancel
            </Button>
          </div>
        </Panel>
      ) : (
        items.length > 0 && (
          <div className="actions">
            <Button onClick={() => open({ kind: 'campaign' })}>Write something new</Button>
          </div>
        )
      )}
      {items.length === 0 && !writing && (
        <EmptyState
          icon="lightbulb"
          title="Your first idea goes here"
          text="Start a campaign, propose a solution or write a blog for City News."
          background="#fff"
        >
          <Button onClick={() => open({ kind: 'campaign' })}>Write something new</Button>
        </EmptyState>
      )}
      {items.length > 0 && (
        <Panel title="What I wrote">
          <ul className="my-ideas">
            {items.map((item) => {
              const [state, color] = states[item.status];
              return (
                <li key={item.id}>
                  <div className="my-ideas__head">
                    <div>
                      <b>{item.title}</b>
                      <small>
                        {[
                          ideaKind(item.kind).label,
                          problemById[item.problem].shortName,
                          toDate(item.createdAt),
                        ].join(', ')}
                      </small>
                    </div>
                    <Tag color={color}>{state}</Tag>
                  </div>
                  {item.reason && <Notice tone="error">{item.reason}</Notice>}
                  <div className="actions">
                    {item.status === 'approved' && (
                      <Button
                        small
                        variant="line"
                        href={item.kind === 'blog' ? '/news' : `/ideas/${item.slug}`}
                      >
                        See it online
                      </Button>
                    )}
                    {item.status !== 'approved' && (
                      <Button
                        small
                        variant="line"
                        onClick={() => open({ kind: item.kind, idea: item })}
                      >
                        Change
                      </Button>
                    )}
                    <ConfirmButton onConfirm={() => remove(item)}>Remove</ConfirmButton>
                  </div>
                </li>
              );
            })}
          </ul>
          {hasMore && (
            <div className="actions">
              <Button variant="line" small onClick={loadMore} disabled={isLoading}>
                Show older ones
              </Button>
            </div>
          )}
        </Panel>
      )}
    </>
  );
}
