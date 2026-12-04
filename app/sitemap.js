import { SITE } from '../lib/site';
import { getPosts } from '../components/Blog';
import { getProducts } from '../lib/products';

export const revalidate = 3600;

// Every public page. Add new pages here (products and blog articles are added automatically from Sanity).
const PAGES = [
  '/', '/about-us', '/careers', '/locations', '/solutions',
  '/distribution-network', '/scientific-publications', '/posters', '/blog',
  '/research-and-development', '/privacy-policy', '/terms-and-conditions', '/cookie-policy', '/disclaimer',
];
const UPDATED = '2026-11-30';

export default async function sitemap() {
  const [posts, products] = await Promise.all([getPosts(), getProducts()]);
  return [
    ...PAGES.map(p => ({ url: SITE + (p === '/' ? '/' : p), lastModified: UPDATED })),
    ...products.map(p => ({ url: `${SITE}/${p.route}`, lastModified: UPDATED })),
    ...posts.map(p => ({ url: `${SITE}/${p.route}`, lastModified: p.publishedAt })),
  ];
}
