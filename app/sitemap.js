import { SITE } from '../lib/site';

// Every public page. Add new pages here.
const PAGES = [
  '/', '/about-us', '/careers', '/locations', '/solutions', '/prokool', '/lamissure', '/lamissure-plus', '/immunance',
  '/metasync', '/nutra1', '/nutra8', '/pathoblock', '/distribution-network', '/scientific-publications', '/posters', '/blog',
  '/blog-antimicrobial-resistance-phytogenics', '/blog-economic-impact-e-coli-poultry', '/blog-heat-stress-in-poultry',
  '/blog-how-to-improve-poultry-immunity', '/blog-india-antibiotic-free-poultry-nutrition', '/blog-phytogenic-solutions-farmed-shrimp',
  '/blog-phytogenics-against-e-coli-swine', '/blog-preventing-e-coli-diarrhea-piglets', '/blog-stress-biomarkers-heat-shock-proteins-broilers',
  '/research-and-development', '/privacy-policy', '/terms-and-conditions', '/cookie-policy', '/disclaimer',
];
const UPDATED = '2026-11-30';

export default function sitemap() {
  return PAGES.map(p => ({ url: SITE + (p === '/' ? '/' : p), lastModified: UPDATED }));
}
