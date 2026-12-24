import MembersView from '@/components/admin/MembersView';

export const metadata = { title: 'GBTG admin' };

export default async function AdminMembersPage({ searchParams }) {
  const { show } = await searchParams;
  return <MembersView startsWith={show === 'pending' ? 'pending' : ''} />;
}
