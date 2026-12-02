/* Nutranovel — Distribution Network page: shared header/footer behaviour + map and export-route animation */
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

  /* Header: transparent over the hero, solid once scrolled */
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
  });
  document.addEventListener('click', e => { if (!e.target.closest('[data-dd]')) dds.forEach(d => setDD(d, false)); });

  /* Search: jump to the matching section of the home page */
  const sBtn = $('#searchBtn'), sBar = $('#searchBar'), sIn = $('#searchInput');
  const setSearch = open => { sBar.hidden = !open; sBtn.setAttribute('aria-expanded', open); if (open) sIn.focus(); };
  sBtn.addEventListener('click', () => setSearch(sBar.hidden));
  sIn.addEventListener('keydown', e => {
    if (e.key === 'Escape') setSearch(false);
    if (e.key !== 'Enter') return;
    const q = sIn.value.trim().toLowerCase();
    if (/poster|magazine|gulf|advert/.test(q)) { location.href = 'posters.html'; return; }
    if (/blog|article|insight/.test(q)) { location.href = 'blog.html'; return; }
    if (/publication|paper|journal|scientific|research|study/.test(q)) { location.href = 'scientific-publications.html'; return; }
    const pg = { prokool: 'prokool', lamissureplus: 'lamissure-plus', lamissure: 'lamissure', immunance: 'immunance', metasync: 'metasync', nutra1: 'nutra1', nutra8: 'nutra8', pathoblock: 'pathoblock' }, qs = q.replace(/\s+/g, ''), pp = Object.keys(pg).find(k => qs.includes(k));
    if (pp) { location.href = `${pg[pp]}.html`; return; }
    if (/export|import|distribut|country|countries|ship|global/.test(q)) { setSearch(false); $('#reach').scrollIntoView(); return; }
    const map = { prokool: 'featured', lamissure: 'featured', metasync: 'featured', pathoblock: 'featured', immunance: 'featured', nutra: 'featured', product: 'featured', poultry: 'species', cattle: 'species', swine: 'species', aqua: 'species', companion: 'species', species: 'species', about: 'about', vision: 'about', mission: 'about', contact: 'contact', reach: 'contact' };
    const hit = Object.keys(map).find(k => q.includes(k));
    if (hit) location.href = `index.html#${map[hit]}`;
    else toast('No match yet — try “Lamissure” or “Poultry”.');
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

  /* Hero entrance + stat count-up */
  requestAnimationFrame(() => $$('.dnh .up').forEach(el => el.classList.add('is-in')));
  if (!reduce) $$('[data-count]').forEach(b => {
    const end = +b.dataset.count, t0 = performance.now() + 500;
    const tick = t => { const k = Math.min(Math.max((t - t0) / 1200, 0), 1); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    b.textContent = '0'; requestAnimationFrame(tick);
  });

  /* Scroll reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* World map: arcs and pins animate in once; country chips highlight their pin */
  const gmap = $('#gmap');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { gmap.classList.add('is-live'); o.disconnect(); } }, { threshold: .3 }).observe(gmap);
  const hl = (i, on) => {
    $$(`.gmap__land--m[data-i="${i}"]`, gmap).forEach(el => el.classList.toggle('is-hl', on));
    $$('.gmap__pin:not(.gmap__pin--home)', gmap)[i]?.classList.toggle('is-hl', on);
    $(`.gmap__list button[data-i="${i}"]`, gmap)?.classList.toggle('is-hl', on);
  };
  $$('.gmap__list button', gmap).forEach(b => {
    const i = +b.dataset.i;
    ['pointerenter', 'focus'].forEach(ev => b.addEventListener(ev, () => hl(i, true)));
    ['pointerleave', 'blur'].forEach(ev => b.addEventListener(ev, () => hl(i, false)));
  });
  $$('.gmap__pin:not(.gmap__pin--home)', gmap).forEach((p, i) => {
    p.addEventListener('pointerenter', () => hl(i, true));
    p.addEventListener('pointerleave', () => hl(i, false));
  });

  /* Export route: the dotted path draws, the plane rides its tip, steps light up when reached */
  const xmap = $('#xmap'), route = $('#xRoute'), mask = $('.xmap__mask'), plane = $('#xPlane');
  const steps = $$('.xstep');
  const desktop = matchMedia('(min-width: 961px)');
  let len = 0, stops = [];
  const measure = () => {
    len = route.getTotalLength();
    // where along the route each step sits (closest sampled point to its centre)
    const vw = +getComputedStyle(xmap).getPropertyValue('--vw'), vh = +getComputedStyle(xmap).getPropertyValue('--vh');
    const pts = Array.from({ length: 600 }, (_, k) => { const l = len * k / 599; const p = route.getPointAtLength(l); return [l, p.x, p.y]; });
    stops = steps.map(s => {
      const x = parseFloat(s.style.getPropertyValue('--x')) / 100 * vw, y = parseFloat(s.style.getPropertyValue('--y')) / 100 * vh;
      let best = pts[0], bd = Infinity;
      pts.forEach(p => { const d = (p[1] - x) ** 2 + (p[2] - y) ** 2; if (d < bd) { bd = d; best = p; } });
      return best[0] / len;
    });
  };
  const place = p => {
    mask.style.setProperty('--draw', (1 - p).toFixed(4));
    const l = Math.max(len * p, 1), a = route.getPointAtLength(l), b = route.getPointAtLength(Math.max(l - 4, 0));
    const ang = Math.atan2(a.y - b.y, a.x - b.x) * 180 / Math.PI + 23;  // icon's nose points ~23° above horizontal
    plane.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    plane.style.opacity = p > .01 ? 1 : 0;
    steps.forEach((s, i) => s.classList.toggle('is-on', p >= stops[i] - .015));
    track(steps.filter(s => s.classList.contains('is-on')).length, p);
  };
  let ticking = false;
  const onFrame = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const pg = max > 0 ? Math.min(scrollY / max, 1) : 0;
    $('#progress').style.setProperty('--p', pg);
    const top = $('#totop'); top.style.setProperty('--p', pg); top.classList.toggle('is-on', scrollY > innerHeight * .8);
    if (!reduce) {
      $$('.xin__img, .dncta').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) $('img', el).style.setProperty('--py', `${((r.top + r.height / 2 - innerHeight / 2) / innerHeight * -40).toFixed(1)}px`);
      });
    }
  };
  /* "Step 03 / 06" tracker in the section header follows the animation */
  const now = $('#xpNow'), nowNum = $('#xpNum'), nowName = $('#xpName');
  const names = steps.map(s => $('h3', s).textContent.replace(/^\s*\d+\.\s*/, '').trim());
  let shown = -1;
  const track = (n, p) => {
    now.style.setProperty('--p', p.toFixed(3));
    const i = Math.max(n - 1, 0);
    if (i === shown) return;
    shown = i;
    nowNum.textContent = String(i + 1).padStart(2, '0');
    nowName.textContent = names[i];
    now.classList.remove('is-tick'); void now.offsetWidth; now.classList.add('is-tick');
  };
  measure();
  // Plays once by itself when the infographic comes into view (not tied to scrolling):
  // the route draws, the plane flies along it and each step appears as it is reached.
  let played = false;
  const play = () => {
    if (played) return;
    played = true;
    const run = ++play.run;  // a newer replay cancels an older one
    if (!desktop.matches) {  // phone timeline: reveal the steps one by one
      steps.forEach((s, i) => setTimeout(() => { if (run !== play.run) return; s.classList.add('is-on'); track(i + 1, (i + 1) / steps.length); }, 250 + i * 450));
      return;
    }
    const dur = 6500, t0 = performance.now();
    const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const tick = t => { if (run !== play.run) return; const k = Math.min((t - t0) / dur, 1); place(ease(k)); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  play.run = 0;
  $('#xpReplay').addEventListener('click', () => {
    if (reduce) return;
    steps.forEach(s => s.classList.remove('is-on'));
    if (desktop.matches) place(0); else track(0, 0);
    played = false;
    setTimeout(play, 350);
  });
  if (reduce) { place(1); steps.forEach(s => s.classList.add('is-on')); track(steps.length, 1); played = true; }
  else {
    place(0);
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { play(); o.disconnect(); } }, { threshold: desktop.matches ? .45 : .15 }).observe(xmap);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }, { passive: true });
  addEventListener('resize', () => { measure(); if (played && desktop.matches) place(1); onFrame(); });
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
