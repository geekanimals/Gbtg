'use client';

import { useState } from 'react';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import Tabs from '@/components/ui/Tabs';
import { hasBackend } from '@/lib/api';
import GroupMembers from './GroupMembers';
import GroupPosts from './GroupPosts';
import GroupWriter from './GroupWriter';
import { useMember } from './MemberProvider';

const css = `
.group-feed{display:grid;gap:20px}
`;

const tabs = [
  { value: 'posts', label: 'Discussion' },
  { value: 'files', label: 'Photos and files' },
  { value: 'members', label: 'Members' },
];

// Everything inside one group. problem: { id, slug }, settings: from getSettings().
export default function GroupFeed({ problem, settings }) {
  const { user } = useMember();
  const [tab, setTab] = useState('posts');
  const [round, setRound] = useState(0); // a new number reads the posts again
  const isInside = Boolean(user?.groups.includes(problem.id));

  return (
    <div className="group-feed">
      <Style id="group-feed" css={css} />
      <GroupWriter problem={problem} isInside={isInside} onPosted={() => setRound(round + 1)} />
      <Panel>
        {hasBackend && <Tabs label="In this group" options={tabs} value={tab} onChange={setTab} />}
        {tab === 'members' ? (
          <GroupMembers problem={problem} isInside={isInside} settings={settings} />
        ) : (
          <GroupPosts
            key={`${tab}-${round}-${user?.id}`}
            problem={problem}
            isInside={isInside}
            onlyFiles={tab === 'files'}
            settings={settings}
          />
        )}
      </Panel>
    </div>
  );
}
