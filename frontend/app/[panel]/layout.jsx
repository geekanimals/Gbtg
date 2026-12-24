import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import AdminFrame, { AdminLogin } from '@/components/admin/AdminFrame';

export const metadata = {
  robots: { index: false, follow: false },
  referrer: 'same-origin', // other websites do not see this address
};

// Asks the backend who is logged in. Runs on the server for every visit.
async function findStaff() {
  try {
    const response = await fetch(`${process.env.API_URL}/api/admin/me`, {
      headers: { cookie: (await cookies()).toString() },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    return { staff: (await response.json()).staff };
  } catch {
    return { staff: null, isBackendDown: true };
  }
}

// The admin panel. Its address is ADMIN_PATH in .env.local; at any other address, and while
// ADMIN_PATH is empty, this is an ordinary "page not found".
export default async function AdminLayout({ params, children }) {
  const { panel } = await params;
  const { ADMIN_PATH, API_URL } = process.env;
  if (!ADMIN_PATH || !API_URL || panel !== ADMIN_PATH) notFound();

  const { staff, isBackendDown } = await findStaff();
  if (!staff) return <AdminLogin isBackendDown={isBackendDown} />;
  return (
    <AdminFrame base={`/${panel}`} staff={staff}>
      {children}
    </AdminFrame>
  );
}
