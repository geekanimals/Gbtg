'use client';

import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import RowList from '@/components/ui/RowList';
import { levelFor } from '@/lib/levels';
import { usePages } from '@/lib/useApi';

// Members see who else is in the group: first name, first letter, area and level.
export default function GroupMembers({ problem, isInside, settings }) {
  const { items, error, hasMore, isLoading, loadMore, reload } = usePages(
    isInside ? `/groups/${problem.id}/members?limit=30` : null,
  );
  if (!isInside) {
    return (
      <EmptyState
        icon="users"
        title="Only for members of this group"
        text="Join the group to see who else is in it."
      />
    );
  }
  if (!items) return <Loading error={error} onRetry={reload} />;
  if (items.length === 0) {
    return (
      <EmptyState
        icon="users"
        title="Nobody to show yet"
        text="Members who chose not to be shown are not in this list."
      />
    );
  }
  return (
    <>
      <RowList
        rows={items.map((member) => ({
          key: member.id,
          icon: 'user',
          title: member.isMe ? `${member.name} (you)` : member.name,
          text: [member.organisation, member.area, levelFor(settings, member.points)]
            .filter(Boolean)
            .join(', '),
        }))}
      />
      {hasMore && (
        <div className="actions">
          <Button variant="line" small onClick={loadMore} disabled={isLoading}>
            Show more
          </Button>
        </div>
      )}
    </>
  );
}
