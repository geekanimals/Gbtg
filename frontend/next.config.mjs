import { oldAddresses } from './lib/oldAddresses.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Links to the old website keep working: each old address leads to its new page.
  redirects: async () => oldAddresses,
};

export default nextConfig;
