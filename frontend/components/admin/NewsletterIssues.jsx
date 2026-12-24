'use client';

import { useEffect, useState } from 'react';
import AccountForm from '@/components/auth/AccountForm';
import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { api } from '@/lib/api';
import { toDate } from '@/lib/format';
import { useApi } from '@/lib/useApi';
import { useAdmin } from './AdminFrame';

const css = `
.issue-row{display:grid;gap:16px}
.issue-row__head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px}
.issue-row__test{max-width:440px}
`;

const testFields = [
  { name: 'email', label: 'Send a test to', type: 'email', required: true, autoComplete: 'email' },
];

function toState({ published, mailing }) {
  if (!published) return ['Draft', 'var(--mute)'];
  if (!mailing) return ['Not sent yet', 'var(--united)'];
  if (mailing.status === 'done') return [`Sent to ${mailing.sent}`, 'var(--green-strong)'];
  if (mailing.status === 'sending') {
    return [`Sending: ${mailing.sent} of ${mailing.total}`, 'var(--water)'];
  }
  return [`Stopped after ${mailing.sent} of ${mailing.total}`, 'var(--red)'];
}

function Issue({ issue, readers, hasMail, onChange }) {
  const { base } = useAdmin();
  const [isTesting, setIsTesting] = useState(false);
  const [message, setMessage] = useState(null); // { tone, text }
  const [state, color] = toState(issue);
  const isStopped = issue.mailing?.status === 'stopped';
  const canSend = hasMail && issue.published && (!issue.mailing || isStopped);

  const test = async (values) => {
    await api(`/admin/newsletters/${issue.id}/test`, { body: values });
    setIsTesting(false);
    setMessage({ tone: 'good', text: `The test is on its way to ${values.email}.` });
  };

  const send = async () => {
    setMessage(null);
    try {
      await api(`/admin/newsletters/${issue.id}/send`, { method: 'POST' });
      onChange();
    } catch (error) {
      setMessage({ tone: 'error', text: error.message });
    }
  };

  return (
    <Panel>
      <div className="issue-row">
        <div className="issue-row__head">
          <div>
            <b>{issue.title}</b>
            <p className="muted">{toDate(issue.date)}</p>
          </div>
          <Tag color={color}>{state}</Tag>
        </div>
        {message && <Notice tone={message.tone}>{message.text}</Notice>}
        {isTesting ? (
          <div className="issue-row__test">
            <AccountForm fields={testFields} submitLabel="Send the test" onSend={test}>
              <Button variant="line" full onClick={() => setIsTesting(false)}>
                Cancel
              </Button>
            </AccountForm>
          </div>
        ) : (
          <div className="actions">
            <Button small variant="line" href={`${base}/content/newsletters/${issue.id}`}>
              Edit
            </Button>
            {issue.published && (
              <Button small variant="line" href={`/newsletters/${issue.slug}`} target="_blank">
                See it on the website
              </Button>
            )}
            {hasMail && (
              <Button small variant="line" onClick={() => setIsTesting(true)}>
                Send me a test
              </Button>
            )}
            {canSend && (
              <ConfirmButton
                variant="primary"
                question={`Yes, send to ${readers} ${readers === 1 ? 'reader' : 'readers'}`}
                onConfirm={send}
              >
                {isStopped ? 'Carry on sending' : 'Send to all readers'}
              </ConfirmButton>
            )}
          </div>
        )}
      </div>
    </Panel>
  );
}

export default function NewsletterIssues() {
  const { base } = useAdmin();
  const { data, error, reload } = useApi('/admin/newsletters');
  const isSending = data?.items.some((issue) => issue.mailing?.status === 'sending');

  // The numbers go up while an issue is on its way.
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = setInterval(reload, 3000);
    return () => clearInterval(timer);
  }, [isSending, reload]);

  if (!data) return <Loading error={error} onRetry={reload} />;
  return (
    <>
      <Style id="issue-row" css={css} />
      {!data.hasMail && (
        <Notice>
          Email is not set up yet, so nothing can be sent. Fill in the SMTP lines in backend/.env.
          Issues can be written and shown on the website already.
        </Notice>
      )}
      {data.items.length === 0 ? (
        <EmptyState
          icon="newspaper"
          title="No issue yet"
          text="Write what happened this month, who stepped up and what changed. Then send it."
          background="#fff"
        >
          <Button href={`${base}/content/newsletters/new`}>Write the first issue</Button>
        </EmptyState>
      ) : (
        <>
          <div className="actions">
            <Button small href={`${base}/content/newsletters/new`}>
              Write a new issue
            </Button>
          </div>
          {data.items.map((issue) => (
            <Issue
              key={issue.id}
              issue={issue}
              readers={data.readers}
              hasMail={data.hasMail}
              onChange={reload}
            />
          ))}
        </>
      )}
    </>
  );
}
