'use client';

import { useMember } from './MemberProvider';

// Hides its content from people who are logged in.
export default function VisitorsOnly({ children }) {
  return useMember().user ? null : children;
}
