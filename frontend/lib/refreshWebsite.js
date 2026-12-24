'use server';

import { updateTag } from 'next/cache';
import { cookies } from 'next/headers';

// Makes the pages read the content again at once, after a change in the admin panel. Without it
// they would do so within a minute. Runs on the server, only for someone in the team.
export async function refreshWebsite() {
  const response = await fetch(`${process.env.API_URL}/api/admin/me`, {
    headers: { cookie: (await cookies()).toString() },
    cache: 'no-store',
  });
  const { staff } = await response.json();
  if (staff) updateTag('content');
}
