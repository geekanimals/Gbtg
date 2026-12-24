'use client';

import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import SearchBox from '@/components/ui/SearchBox';
import Tag from '@/components/ui/Tag';
import { toDate } from '@/lib/format';
import { useAdminList, without } from '@/lib/useAdminList';
import { toQuery, useSearch } from '@/lib/useSearch';
import AdminList from './AdminList';

export default function NewsletterReaders() {
  const search = useSearch();
  const { pages, message, act } = useAdminList(
    `/admin/subscribers${toQuery({ search: search.settled })}`,
  );
  return (
    <>
      <div className="admin-filters">
        <SearchBox
          label="Search emails"
          placeholder="Search by email"
          value={search.text}
          onChange={search.setText}
        />
        <Button href="/api/admin/subscribers.csv" variant="line" small icon="download" download>
          Download (Excel)
        </Button>
      </div>
      <AdminList
        pages={pages}
        message={message}
        empty={{ icon: 'mail', title: 'No emails found' }}
        toRow={(item) => ({
          title: item.email,
          text: `Since ${toDate(item.createdAt)}`,
          end: (
            <>
              {item.active && <Tag>On the list</Tag>}
              {item.waiting && <Tag color="var(--united)">Has not confirmed yet</Tag>}
              {!item.active && !item.waiting && <Tag color="var(--mute)">Left the list</Tag>}
              <ConfirmButton
                onConfirm={() =>
                  act(
                    `/admin/subscribers/${item.id}`,
                    { method: 'DELETE' },
                    without(item.id),
                    'Email removed.',
                  )
                }
              >
                Remove
              </ConfirmButton>
            </>
          ),
        })}
      />
    </>
  );
}
