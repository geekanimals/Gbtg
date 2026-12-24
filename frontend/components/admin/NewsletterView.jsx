'use client';

import { useState } from 'react';
import AppTitle from '@/components/layout/AppTitle';
import Tabs from '@/components/ui/Tabs';
import NewsletterIssues from './NewsletterIssues';
import NewsletterReaders from './NewsletterReaders';

const tabs = [
  { value: 'issues', label: 'Issues' },
  { value: 'readers', label: 'Readers' },
];

export default function NewsletterView() {
  const [tab, setTab] = useState('issues');
  return (
    <>
      <AppTitle title="Newsletter" text="Write one issue a month and send it to all readers." />
      <Tabs label="Show" options={tabs} value={tab} onChange={setTab} />
      {tab === 'issues' ? <NewsletterIssues /> : <NewsletterReaders />}
    </>
  );
}
