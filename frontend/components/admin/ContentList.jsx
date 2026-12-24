'use client';

import AppTitle from '@/components/layout/AppTitle';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import SearchBox from '@/components/ui/SearchBox';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { toDate } from '@/lib/format';
import { useApi } from '@/lib/useApi';
import { toQuery, useSearch } from '@/lib/useSearch';
import ContentEditor from './ContentEditor';
import { useAdmin } from './AdminFrame';

export default function ContentList({ name }) {
  const { base } = useAdmin();
  const search = useSearch();
  const kinds = useApi('/admin/content');
  const list = useApi(`/admin/content/${name}${toQuery({ search: search.settled })}`);
  const kind = kinds.data?.resources.find((resource) => resource.name === name);

  if (!kind) return <Loading error={kinds.error || list.error} onRetry={kinds.reload} />;
  // A page has one entry, so it opens at once.
  if (kind.single) {
    const entry = list.data?.items[0];
    if (!entry) return <Loading error={list.error} onRetry={list.reload} />;
    return <ContentEditor name={name} id={entry.id} />;
  }
  return (
    <>
      <div>
        <Breadcrumb
          items={[{ label: 'Content', href: `${base}/content` }, { label: kind.label }]}
        />
      </div>
      <AppTitle title={kind.label}>
        {!kind.fixed && (
          <Button href={`${base}/content/${name}/new`} small icon="plus">
            Add new
          </Button>
        )}
      </AppTitle>
      <div className="admin-filters">
        <SearchBox
          label={`Search ${kind.label}`}
          placeholder="Search by name"
          value={search.text}
          onChange={search.setText}
        />
      </div>
      <Panel>
        {!list.data && <Loading error={list.error} onRetry={list.reload} />}
        {list.data?.items.length === 0 && <EmptyState icon="file-text" title="Nothing here yet" />}
        {list.data?.items.length > 0 && (
          <RowList
            rows={list.data.items.map((item) => {
              const problem = problemById[item.problem];
              return {
                key: item.id,
                icon: problem?.icon || 'file-text',
                color: problem?.color,
                title: item[kind.titleField],
                text: `Changed ${toDate(item.updatedAt)}`,
                href: `${base}/content/${name}/${item.id}`,
                end: item.published ? null : <Tag color="var(--mute)">Hidden</Tag>,
              };
            })}
          />
        )}
      </Panel>
    </>
  );
}
