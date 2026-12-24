'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, hasBackend } from '@/lib/api';

const MemberContext = createContext(null);

// Knows who is logged in, for the header and every member page.
export default function MemberProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(hasBackend);

  useEffect(() => {
    if (!hasBackend) return;
    api('/auth/me')
      .then((answer) => setUser(answer.user))
      .catch(() => {}) // the website stays usable without the member area
      .finally(() => setIsLoading(false));
  }, []);

  const value = useMemo(
    () => ({
      user,
      setUser,
      isLoading,
      logOut: async () => {
        await api('/auth/logout', { method: 'POST' });
        setUser(null);
      },
    }),
    [user, isLoading],
  );
  return <MemberContext value={value}>{children}</MemberContext>;
}

// const { user, isLoading, setUser, logOut } = useMember();
export const useMember = () => useContext(MemberContext);
