'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useMember } from '@/components/member/MemberProvider';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import { useApi } from '@/lib/useApi';

const css = `
.support-button{display:grid;gap:14px}
.support-button b{font-size:32px;line-height:1.2;color:var(--green-strong)}
`;

// How many members support an idea, and a button to be one of them.
export default function SupportButton({ id, supporters }) {
  const { user } = useMember();
  const pathname = usePathname();
  const path = `/ideas/${id}/support`;
  const { data, setData } = useApi(path);
  const [error, setError] = useState('');
  const count = data?.supporters ?? supporters;

  const change = async () => {
    setError('');
    try {
      setData(await api(path, { method: data?.isSupported ? 'DELETE' : 'PUT' }));
    } catch (problem) {
      setError(problem.message);
    }
  };

  return (
    <div className="support-button">
      <Style id="support-button" css={css} />
      <p>
        <b>{count}</b> {count === 1 ? 'member supports this' : 'members support this'}
      </p>
      {user ? (
        <Button full variant={data?.isSupported ? 'line' : 'primary'} onClick={change}>
          {data?.isSupported ? 'You support this. Undo' : 'I support this'}
        </Button>
      ) : (
        <Button full href={`/login?next=${encodeURIComponent(pathname)}`}>
          Log in to support this
        </Button>
      )}
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}
