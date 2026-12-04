import { cache } from 'react';
import { sanity, img } from './sanity';

/* Scientific publications and posters, edited in Sanity. Their PDFs are served from our own address
   (/assets/docs/papers/<file name>.pdf, see app/assets/docs/[kind]/[file]/route.js) so the lead form can email them. */

export const paperPath = fileName => `/assets/docs/papers/${fileName}.pdf`;

export const getPublications = cache(async () => {
  const docs = (await sanity(`*[_type == "publication" && defined(fileName.current)] | order(year desc, order asc, _createdAt desc){
    title, journal, year, authors, keywords, image, "file": fileName.current }`)) || [];
  return docs.map(d => ({ ...d, keywords: d.keywords || [], src: img(d.image, { w: 900 }), alt: d.image?.alt || '', path: paperPath(d.file) }));
});

export const getPosters = cache(async () => {
  const docs = (await sanity(`*[_type == "poster" && defined(fileName.current)] | order(order asc, year desc){
    magazine, issn, year, summary, pages, request, advert, cover, "file": fileName.current,
    "product": product->{ name, mark, "route": slug.current } }`)) || [];
  return docs.map(d => ({
    ...d, pages: d.pages || [], path: paperPath(d.file),
    advertSrc: img(d.advert, { w: 1400 }), advertAlt: d.advert?.alt || '',
    coverSrc: d.cover?.asset ? img(d.cover, { w: 900 }) : '', coverAlt: d.cover?.alt || '',
  }));
});

/* Every PDF the site can email, by served file name: papers + posters (from Sanity). */
export const getPaperFiles = cache(async () => {
  const docs = (await sanity(`*[_type in ["publication", "poster"] && defined(fileName.current) && defined(pdf.asset)]{ "file": fileName.current, "url": pdf.asset->url }`)) || [];
  return Object.fromEntries(docs.map(d => [d.file, d.url]));
});
