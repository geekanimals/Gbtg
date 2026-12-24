'use client';

import Link from 'next/link';
import AppTitle from '@/components/layout/AppTitle';
import MetricRow from '@/components/member/MetricRow';
import Icon from '@/components/ui/Icon';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Style from '@/components/ui/Style';
import { useApi } from '@/lib/useApi';
import { useAdmin } from './AdminFrame';

const css = `
.waiting{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:20px}
.waiting a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;height:100%;padding:24px;border:1px solid var(--line);border-radius:18px;background:#fff}
.waiting a:hover{border-color:var(--green-strong)}
.waiting b{font-size:36px;font-weight:600;line-height:1.15}
.waiting span{grid-column:1/-1;font-weight:500}
.waiting small{grid-column:1/-1;font-size:14px;color:var(--mute)}
.waiting svg{color:var(--green)}
`;

export default function OverviewView() {
  const { base, staff } = useAdmin();
  const { data, error, reload } = useApi('/admin/overview');
  const isAdmin = staff.role === 'admin';

  const waiting = data && [
    isAdmin && [
      data.newRequests,
      'New requests',
      'From the forms on the website',
      'mail',
      '/requests',
    ],
    [data.proofsWaiting, 'Task proofs', 'Photos and places to check', 'camera', '/task-checks'],
    [data.postsWaiting, 'Group posts', 'Posts and comments to read', 'message-circle', '/posts'],
    [data.ideasWaiting, 'Ideas', 'Campaigns, solutions and blogs', 'lightbulb', '/ideas'],
    isAdmin && [
      data.organisationsWaiting,
      'Organisations',
      'Members to verify',
      'building-2',
      '/members?show=pending',
    ],
  ];

  return (
    <>
      <Style id="waiting" css={css} />
      <AppTitle title="Overview" text="What waits for the team today." />
      {!data && <Loading error={error} onRetry={reload} />}
      {data && (
        <>
          <ul className="waiting">
            {waiting.filter(Boolean).map(([count, title, text, icon, href]) => (
              <li key={title}>
                <Link href={base + href}>
                  <b>{count}</b>
                  <Icon name={icon} />
                  <span>{title}</span>
                  <small>{count > 0 ? text : 'Nothing is waiting'}</small>
                </Link>
              </li>
            ))}
          </ul>
          {isAdmin && (
            <Panel title="So far">
              <MetricRow
                items={[
                  { icon: 'users', value: data.members, label: 'members' },
                  { icon: 'circle-check', value: data.proofsToday, label: 'proofs approved today' },
                  { icon: 'calendar', value: data.rsvps, label: 'event seats taken' },
                  { icon: 'newspaper', value: data.subscribers, label: 'newsletter readers' },
                ]}
              />
            </Panel>
          )}
          <Panel title="Often used">
            <RowList
              rows={[
                {
                  icon: 'newspaper',
                  title: 'Write a news article',
                  href: `${base}/content/articles/new`,
                },
                { icon: 'calendar', title: 'Add an event', href: `${base}/content/events/new` },
                {
                  icon: 'file-text',
                  title: 'Change a page of the website',
                  href: `${base}/content`,
                },
              ]}
            />
          </Panel>
        </>
      )}
    </>
  );
}
