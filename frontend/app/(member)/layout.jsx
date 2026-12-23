import AppShell from '@/components/layout/AppShell';
import SiteHeader from '@/components/layout/SiteHeader';
import PreviewNote from '@/components/member/PreviewNote';
import { memberMenu } from '@/data/navigation';

export const metadata = { robots: { index: false } };

export default function MemberLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <main>
        <AppShell title="My GBTG" label="Member menu" items={memberMenu}>
          <PreviewNote />
          {children}
        </AppShell>
      </main>
    </>
  );
}
