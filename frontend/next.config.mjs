import { oldAddresses } from './lib/oldAddresses.mjs';

const apiUrl = process.env.API_URL;

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // On the server two folders take turns, see server/deploy.sh.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Links to the old website keep working: each old address leads to its new page.
  // The address without www leads to the one with it, because a login belongs to one address.
  redirects: async () => [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'givebacktogurugram.com' }],
      destination: 'https://www.givebacktogurugram.com/:path*',
      permanent: false,
    },
    ...oldAddresses,
  ],
  // The browser talks to /api on this website and Next passes it on to the backend. A picture that is
  // not in public/images comes from its copy in Cloudflare.
  rewrites: async () =>
    apiUrl
      ? [
          { source: '/api/:path*', destination: `${apiUrl}/api/:path*` },
          { source: '/images/:path*', destination: `${apiUrl}/api/images/:path*` },
        ]
      : [],
  // Other websites cannot put our pages in a frame, and browsers do not guess file types.
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
      ],
    },
  ],
  // Tells the forms and the member area whether there is a backend.
  env: { NEXT_PUBLIC_HAS_BACKEND: apiUrl ? 'yes' : '' },
};

export default nextConfig;
