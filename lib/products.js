import { cache } from 'react';
import { sanity, img } from './sanity';

/* Products edited in Sanity. Everything that lists products (home page slider, Solutions page, product pages,
   header menus, search, blog product cards, brochure emails) reads them from getProducts(). */

/* Species used on cards, filters and menus (order = filter order on the Solutions page). */
export const SPECIES = {
  poultry: { label: 'Poultry', icon: 's-poultry', art: 'hen' },
  cattle: { label: 'Cattle', icon: 's-cattle', art: 'cow' },
  aquaculture: { label: 'Aquaculture', icon: 's-aqua', art: 'fish-right' },
  swine: { label: 'Swine', icon: 's-pig', art: 'pig' },
  companion: { label: 'Companion Animal', icon: 's-dog', art: 'dog' },
};

/* Colour schemes an editor can pick for a product: tag + card colour, and the product page colours. */
const T = (pk, sky, hb1, hb2, hb3, hglow, ga, gb, hi, rim, hs) =>
  ({ '--pk': pk, '--pk-sky': sky, '--hb1': hb1, '--hb2': hb2, '--hb3': hb3, '--hglow': hglow, '--ga': ga, '--gb': gb, '--hi': hi, '--rim': rim, '--hs': hs, '--acc': sky });
export const SCHEMES = {
  teal: { tagCls: 'tag--teal', pack: '#DCE8F8', theme: null },
  pink: { tagCls: 'tag--pink', pack: '#F7DCE7', theme: T('#2E8F5E', '#E482B8', '#05201A', '#0A3A2B', '#0E4A38', '#1B6B4C', '86 179 128', '228 130 184', '#D8F5E6', '190 240 215', '5 32 26') },
  violet: { tagCls: 'tag--violet', pack: '#EADFF5', theme: T('#7A4E9C', '#C9A3E8', '#120B22', '#24163F', '#33205A', '#4E2E80', '140 94 156', '201 163 232', '#EAD9F7', '220 195 245', '18 11 34') },
  amber: { tagCls: 'tag--amber', pack: '#FBEFCF', theme: T('#3E55A8', '#ECCC5D', '#0A1130', '#16225A', '#1F2F72', '#2E4296', '78 101 173', '236 204 93', '#FBEFC4', '230 220 170', '10 17 48') },
  blue: { tagCls: 'tag--blue', pack: '#DCE9F7', theme: T('#2F4FC8', '#60B6DC', '#06123A', '#0C2462', '#123182', '#1E4FB8', '53 84 206', '96 182 220', '#D2E6FF', '170 205 255', '6 18 58') },
  cyan: { tagCls: 'tag--cyan', pack: '#D8F1F6', theme: T('#1E8DB8', '#7FE0F0', '#03202C', '#063849', '#0A4A60', '#0E6A8C', '51 172 212', '127 224 240', '#D3F5FB', '170 235 250', '3 32 44') },
  green: { tagCls: 'tag--green', pack: '#D9F2EC', theme: T('#1F8FB0', '#6FD3B9', '#03221F', '#063A3F', '#0A4D55', '#0E6A70', '75 168 147', '55 160 206', '#D2F6EC', '170 240 225', '3 34 31') },
  sky: { tagCls: 'tag--sky', pack: '#E1EEF8', theme: T('#0F72D8', '#58C4F5', '#021638', '#052C66', '#083C88', '#0B58C0', '10 76 231', '72 187 241', '#D6EEFF', '160 215 255', '2 22 56') },
};

/* Sanity rich text (paragraphs, bullet lists, italic/bold/superscript) -> HTML string. */
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MARKS = { em: 'i', strong: 'strong', sup: 'sup', sub: 'sub' };
function spans(block) {
  return (block.children || []).map(c => {
    let t = esc(c.text);
    for (const m of [...(c.marks || [])].reverse()) if (MARKS[m]) t = `<${MARKS[m]}>${t}</${MARKS[m]}>`;
    return t;
  }).join('');
}
export function richHtml(blocks, { inline = false } = {}) {
  if (!Array.isArray(blocks)) return '';
  const tb = blocks.filter(b => b._type === 'block');
  if (inline) return tb.map(spans).join(' ');
  let out = '', list = null;
  for (const b of tb) {
    if (b.listItem) {
      const tag = b.listItem === 'number' ? 'ol' : 'ul';
      if (list !== tag) { if (list) out += `</${list}>`; out += `<${tag}>`; list = tag; }
      out += `<li>${spans(b)}</li>`;
    } else {
      if (list) { out += `</${list}>`; list = null; }
      out += `<p>${spans(b)}</p>`;
    }
  }
  if (list) out += `</${list}>`;
  return out;
}

const join = list => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`);
const fileUrl = f => f?.asset?.url || '';

const QUERY = `*[_type == "product" && defined(slug.current)] | order(order asc, name asc){
  ..., "route": slug.current, "brochureUrl": brochure.asset->url
}`;

function normalise(d) {
  const route = d.route;
  const mark = d.mark || '';
  const display = d.pageName?.trim() || `${d.name}${mark}`;
  const scheme = SCHEMES[d.colour] || SCHEMES.teal;
  const packs = (d.packImages || []).filter(x => x?.image?.asset);
  const imgs = packs.map(x => ({
    cls: `pk--${x.shape || 'bottle'}`,
    src: img(x.image, { h: 900, fit: 'max' }),
    alt: x.image.alt?.trim() || `${d.name} ${x.shape || 'bottle'} pack`,
  }));
  const pageSpecies = d.pageSpecies?.length ? d.pageSpecies : (d.species || []).map(k => SPECIES[k]?.label).filter(Boolean);
  return {
    route,
    key: route.replace(/-/g, ''),
    name: d.name,
    mark,
    display,
    h1: esc(display).replace(/[®™]/g, '<sup>$&</sup>'),
    long: display.replace(/[®™]/g, '').length >= 12,
    tag: d.tag || '',
    ...scheme,
    sub: d.summary || '',
    desc: d.description || '',
    ticks: d.highlights || [],
    species: (d.species || []).filter(k => SPECIES[k]),
    imgs,
    cardImg: imgs.at(-1) || null,
    hero: (d.cutouts || []).filter(x => x?.asset).slice(0, 2).map(x => img(x, { h: 1200, fit: 'max' })),
    headline: d.headline || '',
    lead: d.lead || '',
    pageSpecies,
    speciesText: join(pageSpecies),
    composition: richHtml(d.composition, { inline: true }),
    indication: d.indication || '',
    moa: d.moa || '',
    packaging: d.packaging || '',
    benefits: (d.benefits || []).slice(0, 4).map(b => ({ title: b.title || '', chip: b.chip || '', icon: b.icon || 'bi-leaf', html: richHtml(b.body) })),
    brochure: `${d.name} Brochure`,
    brochureUrl: d.brochureUrl || '',
    brochurePath: d.brochureUrl ? `/assets/docs/brochures/${route}-brochure.pdf` : '',
    title: d.seoTitle?.trim() || `${display} — Solutions — Nutranovel Additives`,
    description: d.seoDescription || d.summary || '',
  };
}

export const getProducts = cache(async () => {
  const docs = (await sanity(QUERY)) || [];
  return docs.filter(d => d.name && d.route).map(normalise);
});

export async function getProduct(route) {
  return (await getProducts()).find(p => p.route === route) || null;
}

/* Search box: product name (lowercase, no spaces/marks) -> page. Longest names first so "lamissureplus" wins over "lamissure". */
/* Data for the header search: products (name, tag, headline, species) and blog articles. */
export function searchIndex(products, posts) {
  return {
    products: products.map(p => ({ n: p.display, r: p.route, t: p.tag, h: p.headline, s: p.pageSpecies, k: p.species })),
    posts: posts.filter(p => p?.title && p.slug).map(p => ({ n: p.title, r: `blog-${p.slug}`, c: p.category || '' })),
  };
}
