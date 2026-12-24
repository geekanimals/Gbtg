import ContentList from '@/components/admin/ContentList';

export const metadata = { title: 'GBTG admin' };

export default async function AdminContentListPage({ params }) {
  const { resource } = await params;
  return <ContentList name={resource} />;
}
