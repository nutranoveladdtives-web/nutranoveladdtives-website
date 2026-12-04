import { SITE } from '../lib/site';
import { getPosts } from '../components/Blog';

export const revalidate = 3600;

// Every public page. Add new pages here (blog articles are added automatically from Sanity).
const PAGES = [
  '/', '/about-us', '/careers', '/locations', '/solutions', '/prokool', '/lamissure', '/lamissure-plus', '/immunance',
  '/metasync', '/nutra1', '/nutra8', '/pathoblock', '/distribution-network', '/scientific-publications', '/posters', '/blog',
  '/research-and-development', '/privacy-policy', '/terms-and-conditions', '/cookie-policy', '/disclaimer',
];
const UPDATED = '2026-11-30';

export default async function sitemap() {
  const posts = await getPosts();
  return [
    ...PAGES.map(p => ({ url: SITE + (p === '/' ? '/' : p), lastModified: UPDATED })),
    ...posts.map(p => ({ url: `${SITE}/${p.route}`, lastModified: p.publishedAt })),
  ];
}
