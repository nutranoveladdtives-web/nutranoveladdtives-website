/* Site search (header search bar, every page with the main header).
   Shows matching products, species, pages and blog articles as the visitor types; Enter (or "Go" on a phone
   keyboard) opens the first result. The product and article list comes from the header (data-index). */
const SPECIES = [
  ['poultry', 'Poultry', 'chicken broiler hen layer bird egg'],
  ['swine', 'Swine', 'pig piglet sow hog'],
  ['cattle', 'Cattle', 'cow dairy buffalo calf ruminant livestock'],
  ['aquaculture', 'Aquaculture', 'fish shrimp prawn aqua'],
  ['companion', 'Companion Animal', 'dog pet cat'],
];
const PAGES = [
  ['Solutions', '/solutions', 'all products range feed additives phytogenic'],
  ['Scientific Publications', '/scientific-publications', 'research paper journal study publication science'],
  ['Blog', '/blog', 'article insight news knowledge hub'],
  ['Posters', '/posters', 'magazine advert advertisement feature editorial'],
  ['Distribution Network', '/distribution-network', 'export import distributor partner country countries global shipping mexico argentina spain russia bangladesh thailand taiwan'],
  ['About Us', '/about-us', 'company story board directors vision mission team leadership'],
  ['Locations', '/locations', 'contact address office factory facility manufacturing plant bhiwandi ambernath thane'],
  ['Careers', '/careers', 'job jobs vacancy vacancies hiring career work cv resume'],
];

const norm = s => String(s || '').toLowerCase().replace(/[®™]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export default function init() {
  const $ = s => document.querySelector(s);
  const btn = $('#searchBtn'), bar = $('#searchBar'), input = $('#searchInput'), list = $('#searchResults');
  if (!btn || !bar || !input || !list || bar.dataset.ready) return;
  bar.dataset.ready = '1';
  const form = input.closest('form');

  let data = { products: [], posts: [] };
  try { data = JSON.parse(input.dataset.index || '{}'); } catch {}
  const items = [
    ...(data.products || []).map(p => ({
      label: p.n, sub: [p.t, (p.s || []).join(', ')].filter(Boolean).join(' · '), url: `/${p.r}`, kind: 'Product',
      name: norm(p.n), words: norm(`${p.n} ${p.r} ${p.t} ${p.h} ${(p.s || []).join(' ')} ${(p.k || []).map(k => SPECIES.find(x => x[0] === k)?.[2]).join(' ')}`),
    })),
    ...SPECIES.map(([k, label, extra]) => ({ label, sub: 'Products for this species', url: `/solutions?species=${k}`, kind: 'Species', name: norm(label), words: norm(`${label} ${extra} species`) })),
    ...PAGES.map(([label, url, extra]) => ({ label, sub: '', url, kind: 'Page', name: norm(label), words: norm(`${label} ${extra}`) })),
    ...(data.posts || []).map(p => ({ label: p.n, sub: '', url: `/${p.r}`, kind: 'Article', name: norm(p.n), words: norm(`${p.n} ${p.c || ''} blog article`) })),
  ];

  const ORDER = { Species: 0, Product: 1, Page: 2, Article: 3 };
  const search = q => {
    const terms = norm(q).split(' ').filter(Boolean);
    if (!terms.length) return [];
    const joined = terms.join('');
    return items.map(it => {
      const hay = ` ${it.words} `;
      const squashed = it.words.replace(/ /g, '');
      const all = terms.every(t => hay.includes(` ${t}`) || (t.length > 2 && hay.includes(t))) || (joined.length > 2 && squashed.includes(joined));
      if (!all) return null;
      const score = ORDER[it.kind] * 10 + (it.name.startsWith(terms[0]) ? 0 : it.name.includes(terms[0]) ? 1 : 2);
      return { it, score };
    }).filter(Boolean).sort((a, b) => a.score - b.score).slice(0, 8).map(x => x.it);
  };

  let results = [], cur = -1;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const render = () => {
    const q = input.value.trim();
    results = search(q);
    cur = results.length ? 0 : -1;
    if (!q) { list.hidden = true; list.innerHTML = ''; input.setAttribute('aria-expanded', 'false'); return; }
    list.innerHTML = results.length
      ? results.map((r, i) => `<li role="option" id="sr-${i}" aria-selected="${i === cur}"><a href="${esc(r.url)}"><span class="searchres__kind">${r.kind}</span><span class="searchres__t">${esc(r.label)}</span>${r.sub ? `<span class="searchres__s">${esc(r.sub)}</span>` : ''}</a></li>`).join('')
      : `<li class="searchres__none">No results for “${esc(q)}”. Try a product name such as Lamissure, or a species such as Poultry.</li>`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    if (cur >= 0) input.setAttribute('aria-activedescendant', 'sr-0'); else input.removeAttribute('aria-activedescendant');
  };
  const move = d => {
    if (!results.length) return;
    cur = (cur + d + results.length) % results.length;
    [...list.children].forEach((li, i) => li.setAttribute('aria-selected', i === cur));
    input.setAttribute('aria-activedescendant', `sr-${cur}`);
  };
  const go = () => {
    if (!results.length) render();
    const r = results[cur >= 0 ? cur : 0];
    if (r) location.href = r.url;
  };
  const setOpen = open => {
    bar.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    if (open) input.focus();
    else { input.value = ''; render(); }
  };

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', 'searchResults');
  input.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => setOpen(bar.hidden));
  input.addEventListener('input', render);
  // the form's own submit (Enter, or "Go" on a phone keyboard) would just reload the page
  form?.addEventListener('submit', e => { e.preventDefault(); go(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Escape') setOpen(false);
  });
  document.addEventListener('click', e => { if (!bar.hidden && !e.target.closest('#searchBar, #searchBtn')) setOpen(false); });
}
