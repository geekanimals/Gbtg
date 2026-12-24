'use client';

import { usePathname } from 'next/navigation';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import { useMember } from './MemberProvider';

// Shows its content to members, and a way to log in to everyone else.
// heading: the page's title for visitors, when the content brings its own.
export default function MemberOnly({ heading, title, text, icon = 'user', children }) {
  const { user, isLoading } = useMember();
  const pathname = usePathname();
  if (user) return children;
  return (
    <>
      {heading && <AppTitle title={heading} />}
      <Panel>
        {isLoading ? (
          <Loading />
        ) : (
          <EmptyState icon={icon} title={title} text={text}>
            <Button href={`/login?next=${encodeURIComponent(pathname)}`}>Log in</Button>
            <Button href="/signup" variant="line">
              Join the movement
            </Button>
          </EmptyState>
        )}
      </Panel>
    </>
  );
}
