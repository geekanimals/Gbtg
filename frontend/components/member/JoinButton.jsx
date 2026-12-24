'use client';

import Button from '@/components/ui/Button';
import { useMember } from './MemberProvider';

// "Join" for visitors. Members have joined already, so theirs opens their own space.
export default function JoinButton({
  href = '/signup',
  memberHref = '/dashboard',
  memberLabel = 'Open my GBTG',
  children,
  ...rest
}) {
  const { user } = useMember();
  return (
    <Button href={user ? memberHref : href} {...rest}>
      {user ? memberLabel : children}
    </Button>
  );
}
