import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Dev uses webpack (see package.json "dev" script) to avoid Turbopack polyfill parse error during migration.
  // If you have a backend at localhost:3001
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
    ];
  },
};

export default nextConfig;