'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useMember } from '@/components/member/MemberProvider';

// Someone who opens the page while logged in goes straight on to `to`. Someone who logs in on
// the page is left alone: the form itself knows where to go next.
export default function SkipForMembers({ to }) {
  const router = useRouter();
  const { user, isLoading } = useMember();
  const isChecked = useRef(false);

  useEffect(() => {
    if (isLoading || isChecked.current) return;
    isChecked.current = true;
    if (user) router.replace(to);
  }, [user, isLoading, router, to]);
  return null;
}
