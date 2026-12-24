'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createContext, useContext } from 'react';
import AccountForm from '@/components/auth/AccountForm';
import { useMember } from '@/components/member/MemberProvider';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import AdminMenu from './AdminMenu';

const css = `
.admin{--header-height:73px;min-height:100vh;background:var(--soft)}
.admin-bar{position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid var(--line)}
.admin-bar__inner{display:flex;align-items:center;justify-content:space-between;gap:16px;height:72px;padding-inline:var(--side-space)}
.admin-body{display:grid;grid-template-columns:264px minmax(0,1fr);align-items:start}
.admin-main{display:grid;gap:28px;align-content:start;width:100%;max-width:1120px;margin-inline:auto;padding:40px var(--side-space) 80px}
.admin-main>*{min-width:0}
.admin .panel{border:1px solid var(--line)}
.admin .metric-row li{border:1px solid var(--line)}
.admin-bar__name,.admin-bar .button{white-space:nowrap}
.admin-bar__name{display:flex;align-items:center;gap:12px;font-size:18px;font-weight:600;color:var(--deep)}
.admin-bar__name img{width:44px;height:44px}
.admin-bar__side{display:flex;align-items:center;gap:16px}
.admin-filters{display:flex;flex-wrap:wrap;align-items:center;gap:14px}
.admin-filters .search-box{flex:1 1 280px;min-height:48px}
.admin-filters .search-box input{height:46px}
.admin-filters .field{flex:0 1 240px}
.admin-filters .field__label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.admin-filters .field select{min-height:48px;padding-block:10px;border-radius:999px}
.admin-login{display:grid;place-items:center;min-height:100vh;padding:40px var(--side-space);background:var(--soft)}
.admin-login__box{display:grid;gap:22px;width:100%;max-width:460px;padding:clamp(24px,4vw,40px);border-radius:24px;background:#fff}
.admin-login h1{font-size:clamp(28px,3vw,36px)}
@media(max-width:960px){.admin-body{grid-template-columns:minmax(0,1fr)}.admin-main{padding-block:26px 60px}}
@media(max-width:640px){.admin-filters .field{flex:1 1 100%}}
@media(max-width:560px){.admin-bar__who,.admin-bar__website{display:none}}
`;

const AdminContext = createContext(null);

// base: the panel's address, for links. staff: { name, role, isOwner }
export const useAdmin = () => useContext(AdminContext);

const loginFields = [
  { name: 'id', label: 'Admin ID', required: true, autoComplete: 'username' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    required: true,
    autoComplete: 'current-password',
  },
];

// What someone without a login gets. The server sends nothing else of the panel.
export function AdminLogin({ isBackendDown }) {
  const router = useRouter();
  return (
    <main className="admin-login">
      <Style id="admin" css={css} />
      <div className="admin-login__box">
        <h1>Log in</h1>
        {isBackendDown && (
          <Notice tone="error">The backend does not answer. Please start it and reload.</Notice>
        )}
        <AccountForm
          fields={loginFields}
          submitLabel="Log in"
          onSend={async (values) => {
            await api('/admin/login', { body: values });
            router.refresh(); // the server now sends the panel
          }}
        />
      </div>
    </main>
  );
}

// The panel's own frame, without the website's header and footer.
export default function AdminFrame({ base, staff, children }) {
  const router = useRouter();
  const { setUser } = useMember();

  const logOut = async () => {
    await api('/admin/logout', { method: 'POST' });
    if (!staff.isOwner) setUser(null); // an editor uses the member login
    router.refresh();
  };

  return (
    <AdminContext value={{ base, staff }}>
      <div className="admin">
        <Style id="admin" css={css} />
        <div className="admin-bar">
          <div className="admin-bar__inner">
            <span className="admin-bar__name">
              <Image src="/logo.webp" alt="" width={88} height={88} />
              GBTG admin
            </span>
            <span className="admin-bar__side">
              <span className="admin-bar__who muted">{staff.name}</span>
              <span className="admin-bar__website">
                <Button href="/" variant="line" small target="_blank">
                  Website
                </Button>
              </span>
              <Button variant="line" small onClick={logOut}>
                Log out
              </Button>
            </span>
          </div>
        </div>
        <div className="admin-body">
          <AdminMenu />
          <main className="admin-main">{children}</main>
        </div>
      </div>
    </AdminContext>
  );
}
