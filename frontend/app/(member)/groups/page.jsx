import AppTitle from '@/components/layout/AppTitle';
import GroupTiles from '@/components/sections/GroupTiles';

export const metadata = { title: 'Groups' };

export default function GroupsPage() {
  return (
    <>
      <AppTitle title="Groups" text="Ten groups, one for each problem." />
      <GroupTiles />
    </>
  );
}
