/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  // The page scripts attach listeners once per page load; StrictMode's double effects would attach them twice in dev.
  reactStrictMode: false,
  async redirects() {
    return [
      // The old Vercel address sends visitors (and search engines) to the real domain.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'nutranoveladdtives-website.vercel.app' }],
        destination: 'https://www.nutranovel.com/:path*',
        permanent: true,
      },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page([a-z0-9-]+).html', destination: '/:page', permanent: true },
    ];
  },
  async headers() {
    // a week for images; PDFs (some served from Sanity by app/assets/docs) may be replaced at any time
    return [{ source: '/assets/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }];
  },
};

export default nextConfig;
