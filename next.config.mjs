/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  // The page scripts attach listeners once per page load; StrictMode's double effects would attach them twice in dev.
  reactStrictMode: false,
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page([a-z0-9-]+).html', destination: '/:page', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }];
  },
};

export default nextConfig;
