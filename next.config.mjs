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
      // Old Wix pages (SEO team, 2026-12-08) — 301 so search engines move their ranking to the new pages
      { source: '/innovation', destination: '/about-us', statusCode: 301 },
      { source: '/services', destination: '/solutions', statusCode: 301 },
      { source: '/milestones', destination: '/about-us', statusCode: 301 },
      // Other old Wix addresses Google may still list (client report, 2026-12-09)
      { source: '/post/:slug*', destination: '/blog', statusCode: 301 },
      { source: '/blog/categories/:slug*', destination: '/blog', statusCode: 301 },
      { source: '/home', destination: '/', statusCode: 301 },
      { source: '/products', destination: '/solutions', statusCode: 301 },
      { source: '/contact', destination: '/locations', statusCode: 301 },
      { source: '/contact-us', destination: '/locations', statusCode: 301 },
      // Unfinished R&D page shows in Google; send it to the Knowledge Hub (client video, 2026-12-10)
      { source: '/research-and-development', destination: '/scientific-publications', statusCode: 301 },
    ];
  },
  async headers() {
    // a week for images; PDFs (some served from Sanity by app/assets/docs) may be replaced at any time
    return [{ source: '/assets/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }];
  },
};

export default nextConfig;
