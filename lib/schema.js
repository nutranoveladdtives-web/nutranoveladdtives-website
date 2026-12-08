import { SITE, SITE_NAME } from './site';

/* Structured data (JSON-LD) for Google, from the SEO team's "ALL Schemas" doc (7 Dec 2026).
   Built from the same Sanity content as the pages, so it stays in step when editors change products,
   blog articles, board members or contact details. Rendered by components/JsonLd.jsx. */

const U = path => `${SITE}${path}`;
export const ORG_ID = U('/#organization');
const WEBSITE_ID = U('/#website');
const LOGO = U('/assets/img/logo.png');
const orgRef = { '@id': ORG_ID };

/* "+91 98926 27362" -> "+91-9892627362" */
const phone = p => {
  const d = String(p || '').replace(/\D/g, '');
  return d.length === 12 && d.startsWith('91') ? `+91-${d.slice(2)}` : (p || '');
};

const address = (streetAddress, addressLocality, postalCode) => ({
  '@type': 'PostalAddress', streetAddress, addressLocality, addressRegion: 'Maharashtra', postalCode, addressCountry: 'IN',
});
const OFFICE = address('1213A, Lodha Supremus, Tower B, District 2, Kolshet Industrial Area', 'Thane West', '400607');
const SITES = [
  ['Nutranovel Corporate Office - Thane', OFFICE],
  ['Nutranovel Manufacturing Unit - Bhiwandi', address('Building No. A8, Unit No. ABC, Babosa Industrial Park, Sonale', 'Bhiwandi', '421302')],
  ['Nutranovel Manufacturing Unit - Ambernath', address('Plot No. 28/18, Konark Business Park, Ambernath (W) MIDC, Ladi Naka, Kalyan-Badlapur Road, Mauje Morivali and Chikhloli', 'Ambernath', '421505')],
];

/* The company, in full (home page and About Us). Phone and email come from Sanity "Site settings". */
export function organization(s) {
  const telephone = phone(s.phone);
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: U('/'),
    logo: { '@type': 'ImageObject', url: LOGO },
    image: LOGO,
    foundingDate: '2018',
    email: s.salesEmail,
    telephone,
    contactPoint: {
      '@type': 'ContactPoint', telephone, email: s.salesEmail,
      contactType: 'sales and customer service', areaServed: 'IN', availableLanguage: 'English',
    },
    address: OFFICE,
    location: SITES.map(([name, a]) => ({ '@type': 'Place', name, address: a })),
    sameAs: ['https://www.linkedin.com/company/nutranovel-additives/'],
  };
}

const shortOrg = { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: U('/'), logo: { '@type': 'ImageObject', url: LOGO }, image: LOGO };
const website = { '@type': 'WebSite', '@id': WEBSITE_ID, url: U('/'), name: SITE_NAME, publisher: orgRef, inLanguage: 'en-IN' };

export function breadcrumb(path, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': U(`${path}#breadcrumb`),
    itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: U(p) })),
  };
}
const graph = list => ({ '@context': 'https://schema.org', '@graph': list });

/* Home: Organization + WebSite + WebPage + breadcrumb. */
export function homeSchema(s) {
  return graph([
    organization(s),
    website,
    { '@type': 'WebPage', '@id': U('/#webpage'), url: U('/'), name: SITE_NAME, isPartOf: { '@id': WEBSITE_ID }, about: orgRef, mainEntity: orgRef, breadcrumb: { '@id': U('/#breadcrumb') }, inLanguage: 'en-IN' },
    breadcrumb('/', [['Home', '/']]),
  ]);
}

/* Solutions: page graph + the product list as a CollectionPage. */
export function solutionsSchema({ title, description }, products) {
  const path = '/solutions';
  return graph([
    shortOrg,
    website,
    { '@type': 'WebPage', '@id': U(`${path}#webpage`), url: U(path), name: title, description, isPartOf: { '@id': WEBSITE_ID }, about: orgRef, publisher: orgRef, breadcrumb: { '@id': U(`${path}#breadcrumb`) }, inLanguage: 'en-IN' },
    breadcrumb(path, [['Home', '/'], ['Solutions', path]]),
    {
      '@type': 'CollectionPage',
      '@id': U(`${path}#collection`),
      url: U(path),
      name: SITE_NAME,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: {
        '@type': 'ItemList',
        name: `${SITE_NAME} Solutions`,
        numberOfItems: products.length,
        itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: U(`/${p.route}`) })),
      },
    },
  ]);
}

const prop = (name, value) => (value && (!Array.isArray(value) || value.length) ? { '@type': 'PropertyValue', name, value } : null);
const split = s => String(s || '').split(/,|\band\b/).map(x => x.trim()).filter(Boolean);

/* Product pages: the doc's product details (category, species, pack sizes, botanicals, indication, mode of action)
   from the product's Sanity fields. No price or offers: products are sold on enquiry. */
export function productSchema(p) {
  const url = U(`/${p.route}`);
  const plain = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: p.display,
    url,
    image: p.hero.at(-1) || p.cardImg?.src || undefined,
    description: p.description || p.sub,
    category: p.headline || p.tag,
    brand: { '@type': 'Brand', name: SITE_NAME },
    manufacturer: orgRef,
    audience: p.pageSpecies.length ? { '@type': 'Audience', audienceType: p.pageSpecies.join(', ') } : undefined,
    additionalProperty: [
      prop('Target species', p.pageSpecies),
      prop('Packaging sizes', split(p.packaging)),
      prop('Botanical composition', split(plain(p.composition))),
      prop('Indication', p.indication),
      prop('Mechanism of action', p.moa),
    ].filter(Boolean),
  };
}

/* About Us: the company, plus the board of directors as people. */
export function aboutSchema(s, board, boardImg) {
  return graph([
    organization(s),
    { '@type': 'AboutPage', '@id': U('/about-us#webpage'), url: U('/about-us'), name: `About Us | ${SITE_NAME}`, isPartOf: { '@id': WEBSITE_ID }, about: orgRef, inLanguage: 'en-IN' },
    ...board.filter(d => d?.name).map(d => ({
      '@type': 'Person',
      '@id': U(`/about-us#${d.name.toLowerCase().replace(/^dr\.?\s*/, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`),
      name: d.name,
      url: U('/about-us#board'),
      image: boardImg(d) || undefined,
      jobTitle: d.role || undefined,
      worksFor: orgRef,
    })),
  ]);
}

/* Blog articles. Dates are the "Published on" date set in Sanity. */
export function postSchema(p, images) {
  const url = U(`/${p.route}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: p.title,
    description: p.excerpt,
    image: images.filter(Boolean),
    author: { '@type': 'Organization', name: SITE_NAME, url: U('/') },
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, logo: { '@type': 'ImageObject', url: LOGO } },
    datePublished: p.publishedAt || undefined,
    dateModified: p._updatedAt || p.publishedAt || undefined,
    inLanguage: 'en-IN',
  };
}
