/* Nutranovel — Solutions page: shared header/footer behaviour + species filter and product details */
export default function init() {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!reduce) document.documentElement.classList.add('motion');

  const toast = msg => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('is-on'), 2600);
  };

  /* Header: transparent over the banner, solid once scrolled */
  const hdr = $('#hdr');
  const onScroll = () => hdr.classList.toggle('is-scrolled', scrollY > 10);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* Dropdown menus (same behaviour as the home page) */
  const dds = $$('[data-dd]');
  const setDD = (item, open) => { item.classList.toggle('is-open', open); $('.nav__a', item).setAttribute('aria-expanded', open); };
  dds.forEach(item => {
    const trigger = $('.nav__a', item);
    item.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { item.classList.remove('is-closed'); trigger.setAttribute('aria-expanded', true); } });
    item.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setDD(item, false); });
    trigger.addEventListener('click', e => {
      if (!trigger.hasAttribute('href')) { e.preventDefault(); dds.forEach(d => setDD(d, d === item)); return; }  // menu label, no page
      if (matchMedia('(hover: none)').matches && !item.classList.contains('is-open')) { e.preventDefault(); dds.forEach(d => setDD(d, d === item)); }
    });
    trigger.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === ' ' || (e.key === 'Enter' && !trigger.hasAttribute('href'))) { e.preventDefault(); setDD(item, true); $('.dd a', item).focus(); } });
    item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) setDD(item, false); });
    item.addEventListener('keydown', e => { if (e.key === 'Escape') { setDD(item, false); item.classList.add('is-closed'); trigger.focus(); } });
    $$('.dd a', item).forEach(a => a.addEventListener('click', () => { setDD(item, false); item.classList.add('is-closed'); a.blur(); }));
  });
  document.addEventListener('click', e => { if (!e.target.closest('[data-dd]')) dds.forEach(d => setDD(d, false)); });

  /* Mobile drawer */
  const drawer = $('#drawer'), mBtn = $('#menuBtn');
  const setDrawer = open => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', !open);
    mBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  mBtn.addEventListener('click', () => setDrawer(true));
  $('#menuClose').addEventListener('click', () => setDrawer(false));
  drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });

  /* Search: products and species open right here, anything else goes to the home page */
  const sBtn = $('#searchBtn'), sBar = $('#searchBar'), sIn = $('#searchInput');
  const setSearch = open => { sBar.hidden = !open; sBtn.setAttribute('aria-expanded', open); if (open) sIn.focus(); };
  sBtn.addEventListener('click', () => setSearch(sBar.hidden));
  sIn.addEventListener('keydown', e => {
    if (e.key === 'Escape') setSearch(false);
    if (e.key !== 'Enter') return;
    const q = sIn.value.trim().toLowerCase().replace(/\s+/g, '');
    if (!q) return;
    setSearch(false);
    const prod = Object.keys(DATA.products).sort((a, b) => b.length - a.length).find(s => q.includes(s));
    if (prod) { open(prod); return; }
    const sp = { poultry: 'poultry', chicken: 'poultry', cattle: 'cattle', cow: 'cattle', aqua: 'aquaculture', fish: 'aquaculture', shrimp: 'aquaculture', swine: 'swine', pig: 'swine', companion: 'companion', dog: 'companion', pet: 'companion' };
    const hit = Object.keys(sp).find(k => q.includes(k));
    if (hit) { filter(sp[hit], { scroll: true }); return; }
    if (/distribut|export|import|countr/.test(q)) { location.href = '/distribution-network'; return; }
    if (/career|job|vacanc|hiring|cv/.test(q)) { location.href = '/careers'; return; }
    if (/location|address|office|factory|facility|bhiwandi|ambernath|thane/.test(q)) { location.href = '/locations'; return; }
    if (/about|board|director/.test(q)) { location.href = '/about-us'; return; }
    if (/vision|mission/.test(q)) { location.href = '/#about'; return; }
    toast('No match yet — try “Lamissure” or “Poultry”.');
  });

  /* Placeholder links (Knowledge Hub, YouTube) */
  $$('[data-todo]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    toast({ knowledge: 'Knowledge Hub coming soon.', youtube: 'YouTube channel coming soon.' }[el.dataset.todo] || 'Coming soon.');
  }));

  /* Banner entrance + scroll reveal */
  requestAnimationFrame(() => $$('.solh .up').forEach(el => el.classList.add('is-in')));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- Products ---------- */
  const DATA = JSON.parse($('#solData').textContent);
  const cards = $$('.pcard'), tiles = $$('.spf'), count = $('#solCount'), empty = $('#solEmpty');

  /* Species filter: tiles (and the banner shortcuts) show only the products for that species */
  const filter = (key, { scroll = false, instant = false } = {}) => {
    if (!tiles.some(t => t.dataset.filter === key)) key = 'all';
    tiles.forEach(t => { const on = t.dataset.filter === key; t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', on); });
    let n = 0;
    cards.forEach(c => {
      const show = key === 'all' || c.dataset.species.split(' ').includes(key);
      c.hidden = !show;
      c.classList.remove('is-pop');
      if (show) { c.style.setProperty('--n', n++); void c.offsetWidth; c.classList.add('is-pop'); }
    });
    count.textContent = n;
    empty.hidden = n > 0;
    if (scroll) $('#products').scrollIntoView({ behavior: reduce || instant ? 'instant' : 'smooth' });
  };
  tiles.forEach(t => t.addEventListener('click', () => {
    filter(t.dataset.filter);
    history.replaceState(null, '', t.dataset.filter === 'all' ? location.pathname + '#products' : `?species=${t.dataset.filter}#products`);
  }));
  $$('.solh__species a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); filter(a.dataset.filter, { scroll: true }); }));

  /* Product details popup */
  const modal = $('#pmodal');
  const open = slug => {
    const p = DATA.products[slug];
    if (!p) return;
    if (p.page) { location.href = p.page; return; }  // products with their own page
    const vis = $('#pmVis');
    vis.innerHTML = p.imgs.map(([cls, src]) => `<img class="pk ${cls}" src="${src}" alt="${p.name} ${cls.slice(4)} pack">`).join('');
    vis.classList.toggle('is-duo', p.imgs.length === 2);
    modal.style.setProperty('--pack', p.pack);
    const tag = $('#pmTag'); tag.className = `tag ${p.tagCls}`; tag.textContent = p.tag;
    $('#pmName').innerHTML = '';
    $('#pmName').append(p.name);
    if (p.mark) { const s = document.createElement('sup'); s.textContent = p.mark; $('#pmName').append(s); }
    $('#pmSub').textContent = p.sub;
    $('#pmDesc').textContent = p.desc;
    $('#pmTicks').replaceChildren(...p.ticks.map(t => Object.assign(document.createElement('li'), { textContent: t })));
    $('#pmFor').innerHTML = p.species.map(k => `<li><svg aria-hidden="true"><use href="#${DATA.species[k][1]}"/></svg>${DATA.species[k][0]}</li>`).join('');
    $('#pmAsk').href = `${$('#pmAsk').getAttribute('href').split('?')[0]}?subject=${encodeURIComponent(p.name + ' enquiry')}`;
    modal.showModal();
  };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => open(b.dataset.open)));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', () => modal.close()));
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* Deep links from the menus: ?species=poultry filters, ?product=prokool opens that product */
  const qs = new URLSearchParams(location.search);
  if (qs.get('species')) filter(qs.get('species'), { scroll: true, instant: true });
  if (qs.get('product')) { $('#products').scrollIntoView({ behavior: 'instant' }); open(qs.get('product')); }

  /* Scroll-linked: progress bar + back-to-top */
  const prog = $('#progress'), top = $('#totop');
  let ticking = false;
  const onFrame = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    prog.style.setProperty('--p', p);
    top.style.setProperty('--p', p);
    top.classList.toggle('is-on', scrollY > innerHeight * .8);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }, { passive: true });
  onFrame();

  /* Footer: entrance, cursor-following glow, newsletter */
  const ftr = $('.ftr');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ftr.classList.add('is-in'); o.disconnect(); } }, { threshold: .15 }).observe(ftr);
  if (fine && !reduce) {
    const glow = $('.ftr__glow'), mark = $('.ftr__mark');
    ftr.addEventListener('pointermove', e => {
      const r = ftr.getBoundingClientRect();
      glow.style.setProperty('--gx', `${e.clientX - r.left}px`);
      glow.style.setProperty('--gy', `${e.clientY - r.top}px`);
      mark.style.setProperty('--mx', `${e.clientX - mark.getBoundingClientRect().left}px`);
    });
  }
  const news = $('#news'), msg = $('#newsMsg');
  news.addEventListener('submit', e => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#nlEmail').value.trim());
    msg.className = 'news__msg ' + (ok ? 'is-ok' : 'is-err');
    msg.textContent = ok ? 'Thank you — you’re on the list.' : 'Please enter a valid email address.';
  });
  $('#yr').textContent = new Date().getFullYear();
}
