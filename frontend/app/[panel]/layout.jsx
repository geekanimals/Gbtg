import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import AdminFrame, { AdminLogin } from '@/components/admin/AdminFrame';

export const metadata = {
  robots: { index: false, follow: false },
  referrer: 'same-origin', // other websites do not see this address
};

// Asks the backend whether this is the panel's address and who is logged in. Runs on the server
// for every visit.
async function askBackend(panel) {
  if (!process.env.API_URL || !/^[a-z0-9-]+$/.test(panel)) return {};
  try {
    const response = await fetch(`${process.env.API_URL}/api/admin/me?panel=${panel}`, {
      headers: { cookie: (await cookies()).toString() },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    return await response.json();
  } catch {
    return {};
  }
}

// The admin panel. Its address is ADMIN_PATH in backend/.env; at any other address, and while the
// backend does not answer, this is an ordinary "page not found".
export default async function AdminLayout({ params, children }) {
  const { panel } = await params;
  const { isPanel, staff } = await askBackend(panel);
  if (!isPanel) notFound();
  if (!staff) return <AdminLogin />;
  return (
    <AdminFrame base={`/${panel}`} staff={staff}>
      {children}
    </AdminFrame>
  );
}
