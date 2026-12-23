import AppShell from '@/components/layout/AppShell';
import SiteHeader from '@/components/layout/SiteHeader';
import { adminMenu } from '@/data/navigation';

// These screens hold no data yet. Put a login check here before connecting the backend.
export const metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <main>
        <AppShell title="GBTG admin" label="Admin menu" items={adminMenu}>
          {children}
        </AppShell>
      </main>
    </>
  );
}
