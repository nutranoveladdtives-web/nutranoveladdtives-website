/* Nutranovel — shared behaviour for inner pages built on the home page header/footer
   (header state, dropdowns, search, mobile drawer, placeholders, reveal, progress, footer).
   Exposes window.NN = { $, $$, reduce, fine, toast } for the page's own script. */
(() => {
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
  window.NN = { $, $$, reduce, fine, toast };

  /* Header: transparent over the banner, solid once scrolled */
  const hdr = $('#hdr');
  const onScroll = () => hdr.classList.toggle('is-scrolled', scrollY > 10);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* Dropdown menus */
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

  /* Search: send the visitor to the right page */
  const sBtn = $('#searchBtn'), sBar = $('#searchBar'), sIn = $('#searchInput');
  const setSearch = open => { sBar.hidden = !open; sBtn.setAttribute('aria-expanded', open); if (open) sIn.focus(); };
  sBtn.addEventListener('click', () => setSearch(sBar.hidden));
  sIn.addEventListener('keydown', e => {
    if (e.key === 'Escape') setSearch(false);
    if (e.key !== 'Enter') return;
    const q = sIn.value.trim().toLowerCase().replace(/\s+/g, '');
    if (!q) return;
    if (/poster|magazine|gulf|advert/.test(q)) { location.href = 'posters.html'; return; }
    if (/blog|article|insight/.test(q)) { location.href = 'blog.html'; return; }
    if (/publication|paper|journal|scientific|research|study/.test(q)) { location.href = 'scientific-publications.html'; return; }
    const pages = { prokool: 'prokool', lamissureplus: 'lamissure-plus', lamissure: 'lamissure', immunance: 'immunance', metasync: 'metasync', nutra1: 'nutra1', nutra8: 'nutra8', pathoblock: 'pathoblock' };
    const prod = Object.keys(pages).find(s => q.includes(s));
    if (prod) { location.href = `${pages[prod]}.html`; return; }
    const sp = { poultry: 'poultry', chicken: 'poultry', cattle: 'cattle', cow: 'cattle', aqua: 'aquaculture', fish: 'aquaculture', swine: 'swine', pig: 'swine', companion: 'companion', dog: 'companion', pet: 'companion' };
    const hit = Object.keys(sp).find(k => q.includes(k));
    if (hit) { location.href = `solutions.html?species=${sp[hit]}`; return; }
    if (/solution|product/.test(q)) { location.href = 'solutions.html'; return; }
    if (/distribut|export|import|countr/.test(q)) { location.href = 'distribution-network.html'; return; }
    if (/career|job|vacanc|hiring|cv/.test(q)) { location.href = 'careers.html'; return; }
    if (/location|address|office|factory|facility|bhiwandi|ambernath|thane/.test(q)) { location.href = 'locations.html'; return; }
    if (/about|board|director/.test(q)) { location.href = 'about-us.html'; return; }
    if (/vision|mission/.test(q)) { location.href = 'index.html#about'; return; }
    toast('No match yet — try “Lamissure” or “Poultry”.');
  });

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

  /* Placeholder links (Knowledge Hub, YouTube) */
  $$('[data-todo]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    toast({ knowledge: 'Knowledge Hub coming soon.', youtube: 'YouTube channel coming soon.' }[el.dataset.todo] || 'Coming soon.');
  }));

  /* Banner entrance + scroll reveal */
  requestAnimationFrame(() => $$('[data-hero] .up, .up[data-hero]').forEach(el => el.classList.add('is-in')));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* Scroll progress + back-to-top */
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
})();
