'use client';

import AppTitle from '@/components/layout/AppTitle';
import { toDateTime } from '@/lib/format';
import { usePages } from '@/lib/useApi';
import AdminList from './AdminList';

export default function HistoryView() {
  return (
    <>
      <AppTitle title="History" text="Who in the team changed what, and when." />
      <AdminList
        pages={usePages('/admin/history')}
        empty={{ icon: 'clock', title: 'No changes yet' }}
        toRow={(item) => ({
          title: `${item.action}: ${item.target}`,
          text: [`${item.by}, ${toDateTime(item.createdAt)}`, item.details]
            .filter(Boolean)
            .join('. '),
        })}
      />
    </>
  );
}
