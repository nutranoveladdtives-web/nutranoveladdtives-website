/* Nutranovel v2 — home page interactions */
export default function init() {
  document.documentElement.classList.add('js');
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

  /* Header shadow on scroll */
  const hdr = $('#hdr');
  const onScroll = () => hdr.classList.toggle('is-scrolled', scrollY > 10);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* Active nav link follows the section in view */
  const links = $$('.nav__a[data-spy]');
  const byId = Object.fromEntries(links.map(a => [a.dataset.spy, a]));
  const alias = { why: 'about' };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const a = byId[e.target.id] || byId[alias[e.target.id]];
      if (!a) return;
      links.forEach(l => { l.classList.toggle('is-on', l === a); l.toggleAttribute('aria-current', l === a); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'species', 'featured', 'about', 'why', 'contact'].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* Dropdown menus: hover on desktop, tap/keyboard friendly */
  const dds = $$('[data-dd]');
  const setDD = (item, open) => {
    item.classList.toggle('is-open', open);
    $('.nav__a', item).setAttribute('aria-expanded', open);
  };
  dds.forEach(item => {
    const trigger = $('.nav__a', item);
    item.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { item.classList.remove('is-closed'); trigger.setAttribute('aria-expanded', true); } });
    item.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setDD(item, false); });
    // touch: first tap opens the panel, second tap follows the link
    trigger.addEventListener('click', e => {
      if (!trigger.hasAttribute('href')) { e.preventDefault(); dds.forEach(d => setDD(d, d === item)); return; }  // menu label, no page
      if (matchMedia('(hover: none)').matches && !item.classList.contains('is-open')) {
        e.preventDefault();
        dds.forEach(d => setDD(d, d === item));
      }
    });
    trigger.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); setDD(item, true); $('.dd a', item).focus(); }
    });
    item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) setDD(item, false); });
    item.addEventListener('keydown', e => {
      if (e.key === 'Escape') { setDD(item, false); item.classList.add('is-closed'); trigger.focus(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = $$('.dd a', item), i = items.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
      }
    });
    // close the panel after choosing an item
    $$('.dd a', item).forEach(a => a.addEventListener('click', () => { setDD(item, false); item.classList.add('is-closed'); a.blur(); }));
  });
  document.addEventListener('click', e => { if (!e.target.closest('[data-dd]')) dds.forEach(d => setDD(d, false)); });

  /* Search bar */
  const sBtn = $('#searchBtn'), sBar = $('#searchBar'), sIn = $('#searchInput');
  const setSearch = open => { sBar.hidden = !open; sBtn.setAttribute('aria-expanded', open); if (open) sIn.focus(); };
  sBtn.addEventListener('click', () => setSearch(sBar.hidden));
  $$('a', sBar).forEach(a => a.addEventListener('click', () => setSearch(false)));
  sIn.addEventListener('keydown', e => {
    if (e.key === 'Escape') setSearch(false);
    if (e.key === 'Enter') {
      const q = sIn.value.trim().toLowerCase();
      const map = { prokool: 'featured', lamissure: 'featured', metasync: 'featured', pathoblock: 'featured', immunance: 'featured', nutra: 'featured', product: 'featured', solution: 'species', distribution: 'contact', export: 'contact', reach: 'contact', career: 'contact', location: 'contact', about: 'about', species: 'species', poultry: 'species', cattle: 'species', swine: 'species', pig: 'species', aquaculture: 'species', aqua: 'species', companion: 'species', pet: 'species', dog: 'species', vision: 'about', mission: 'about', contact: 'contact' };
      if (/poster|magazine|gulf|advert/.test(q)) { location.href = '/posters'; return; }
      if (/blog|article|insight/.test(q)) { location.href = '/blog'; return; }
      if (/publication|paper|journal|scientific|research|study/.test(q)) { location.href = '/scientific-publications'; return; }
      const pg = { prokool: 'prokool', lamissureplus: 'lamissure-plus', lamissure: 'lamissure', immunance: 'immunance', metasync: 'metasync', nutra1: 'nutra1', nutra8: 'nutra8', pathoblock: 'pathoblock' }, qs = q.replace(/\s+/g, ''), pp = Object.keys(pg).find(k => qs.includes(k));
      if (pp) { location.href = `/${pg[pp]}`; return; }
      if (/distribut|export|import|countr/.test(q)) { location.href = '/distribution-network'; return; }
      const hit = Object.keys(map).find(k => q.includes(k));
      const prod = [...$$('.fslide')].map(s => s.getAttribute('aria-label')).sort((x, y) => y.length - x.length).find(n => q.includes(n.toLowerCase()));
      if (prod) $(`.ftabs button:nth-child(${[...$$('.fslide')].findIndex(s => s.getAttribute('aria-label') === prod) + 1})`).click();
      if (hit) { document.getElementById(map[hit]).scrollIntoView(); setSearch(false); }
      else toast('No match yet — try “Lamissure” or “Poultry”.');
    }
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

  /* Placeholder actions (brochure / film not supplied yet) */
  $$('[data-todo]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    toast({ video: 'Brand film coming soon.', knowledge: 'Knowledge Hub coming soon.', youtube: 'YouTube channel coming soon.' }[el.dataset.todo] || 'Brochure download coming soon.');
  }));

  /* Hero products carousel — auto-advance is driven by the progress bar
     animation, so hovering/focusing (which pauses it in CSS) pauses the carousel */
  const slides = $$('.fslide'), tabs = $$('.ftabs button'), dots = $$('.leafdots i'), count = $('#fCount'), bar = $('#fBar');
  const fcard = $('#fcard');
  let cur = 0;
  const restartBar = () => { bar.classList.remove('is-run'); void bar.offsetWidth; if (!reduce) bar.classList.add('is-run'); };
  const go = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    tabs.forEach((t, k) => { t.classList.toggle('is-on', k === cur); t.setAttribute('aria-selected', k === cur); });
    dots.forEach((d, k) => d.classList.toggle('is-on', k === cur));
    // keep the active tab visible in the scrollable tab row
    const tl = tabs[cur].parentElement, tr = tabs[cur].getBoundingClientRect(), lr = tl.getBoundingClientRect();
    tl.scrollBy({ left: tr.left - lr.left - (lr.width - tr.width) / 2, behavior: reduce ? 'auto' : 'smooth' });
    count.textContent = `0${cur + 1} / 0${slides.length}`;
    count.classList.remove('flip'); void count.offsetWidth; count.classList.add('flip');
    restartBar();
  };
  bar.addEventListener('animationend', () => go(cur + 1));
  $('#fPrev').addEventListener('click', () => go(cur - 1));
  $('#fNext').addEventListener('click', () => go(cur + 1));
  tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  fcard.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') { go(cur + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(cur - 1); e.preventDefault(); }
  });
  // swipe
  let sx = null;
  const fs = $('.fslides');
  fs.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') sx = e.clientX; });
  fs.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });
  fs.addEventListener('pointercancel', () => { sx = null; });
  // only run the timer while the card is on screen
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !bar.classList.contains('is-run')) restartBar(); }, { threshold: .3 }).observe(fcard);

  /* Nav deep links: open a product slide / highlight a species */
  const slideIdx = name => slides.findIndex(sl => sl.getAttribute('aria-label').toLowerCase() === name.toLowerCase());
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-product]');
    if (p) {
      const i = slideIdx(p.dataset.product);
      if (i >= 0) go(i);
      else toast(`${p.dataset.product} — product page coming soon.`);
    }
    const sp = e.target.closest('[data-species]');
    if (sp) {
      const name = sp.dataset.species.toLowerCase();
      const card = $$('.sp').find(c => { const h = $('h3', c).textContent.toLowerCase(); return h === name || (name === 'aquaculture' && h === 'aqua'); });
      if (card) { card.classList.remove('is-ping'); void card.offsetWidth; card.classList.add('is-ping'); }
    }
  });


  /* Lead form: gate catalogue / brochure downloads behind Name + Email */
  const lead = $('#lead'), leadForm = $('#leadForm'), leadDone = $('#leadDone'), leadFile = $('#leadFile');
  let leadReq = null;
  try { localStorage.removeItem('nn-lead'); } catch {}  // details are never remembered; clear what older versions saved
  const startDownload = href => { const a = document.createElement('a'); a.href = href; a.download = ''; document.body.append(a); a.click(); a.remove(); };
  const openLead = el => {
    const href = el.getAttribute('href');
    leadReq = { doc: el.dataset.lead, href: href && href !== '#' ? href : null };
    $('#leadDoc').textContent = leadReq.doc;
    leadForm.hidden = false; leadDone.hidden = true;
    leadForm.reset();  // always start with an empty form
    $$('.lead__f', leadForm).forEach(f => f.classList.remove('is-err'));
    lead.showModal();
    leadForm.elements.name.focus();
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    openLead(t);
  });
  $$('[data-lead-close]', lead).forEach(b => b.addEventListener('click', () => lead.close()));
  lead.addEventListener('click', e => { if (e.target === lead) lead.close(); });  // backdrop
  const checks = {
    name: v => v.length >= 2,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    phone: v => !v || /^[+\d][\d\s()-]{6,19}$/.test(v),
  };
  leadForm.addEventListener('input', e => { const f = e.target.closest('.lead__f'); if (f) f.classList.remove('is-err'); });
  leadForm.addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries(['name', 'email', 'phone', 'company', 'website'].map(k => [k, leadForm.elements[k].value.trim()]));
    let first = null;
    Object.entries(checks).forEach(([k, ok]) => {
      const bad = !ok(data[k]);
      leadForm.elements[k].closest('.lead__f').classList.toggle('is-err', bad);
      if (bad && !first) first = leadForm.elements[k];
    });
    if (first) { first.focus(); return; }
    const btn = $('button[type="submit"]', leadForm);
    btn.disabled = true;
    let emailed = false;
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, document: leadReq.doc, page: location.pathname }) });
      emailed = Boolean((await r.json()).emailed);
    } catch {}  // never block the download on a network hiccup
    btn.disabled = false;
    leadForm.reset();
    leadForm.hidden = true; leadDone.hidden = false;
    if (leadReq.href) {
      $('#leadMsg').textContent = `Your ${leadReq.doc} download has started.`;
      leadFile.hidden = false; leadFile.href = leadReq.href;
      startDownload(leadReq.href);
    } else if (emailed) {
      $('#leadMsg').textContent = `Thanks, ${data.name.split(' ')[0]}. We've emailed the ${leadReq.doc} to ${data.email}. Please check your inbox (and spam folder).`;
      leadFile.hidden = true;
    } else {
      $('#leadMsg').textContent = `Thanks, ${data.name.split(' ')[0]}. Our team will email you the ${leadReq.doc} shortly.`;
      leadFile.hidden = true;
    }
  });

  /* Newsletter */
  const news = $('#news'), msg = $('#newsMsg');
  news.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#nlEmail').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    msg.className = 'news__msg ' + (ok ? 'is-ok' : 'is-err');
    msg.textContent = ok ? 'Thank you — you’re on the list.' : 'Please enter a valid email address.';
    if (ok) { news.reset(); burst($('button', news)); }
  });

  /* ---------- Page loader: hold until the page has loaded (min ~1.9s so the mark can finish drawing) ---------- */
  const loader = $('#loader'), lbar = $('.loader__bar i'), lpct = $('#loaderPct'), t0 = performance.now();
  const revealHero = () => $$('.hero .up').forEach(el => el.classList.add('is-in'));
  let lp = .04, done = false;
  const setLp = v => { lp = v; lbar.style.setProperty('--lp', v.toFixed(3)); lpct.textContent = `${Math.round(v * 100)}%`; };
  const creep = setInterval(() => setLp(lp + (.88 - lp) * .1), 110);
  const finish = () => {
    if (done) return; done = true; clearInterval(creep);
    // count up the rest of the way, then lift the panel
    const from = lp, s0 = performance.now();
    const fill = now => { const k = Math.min((now - s0) / 380, 1); setLp(from + (1 - from) * k); if (k < 1) requestAnimationFrame(fill); };
    requestAnimationFrame(fill);
    setTimeout(() => {
      loader.classList.add('is-done');
      document.documentElement.classList.remove('is-loading');
      setTimeout(revealHero, reduce ? 0 : 350);
      setTimeout(() => loader.remove(), 1100);
    }, reduce ? 0 : Math.max(0, 1900 - (performance.now() - t0)) + 450);   // let the mark finish drawing
  };
  if (document.readyState === 'complete') finish(); else addEventListener('load', finish);
  setTimeout(finish, 5000);   // never hold the page hostage to a slow asset

  /* Reveal on load / scroll */
  $$('.sec__head, .sp, .fcard, .wcard, .rd__intro, .rd__lib, .cta').forEach((el, i) => {
    el.classList.add('rv');
    el.style.transitionDelay = `${(i % 3) * 70}ms`;
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('is-in');
    io.unobserve(el);
    // hand transform/transition back to the element's own hover styles
    setTimeout(() => { el.classList.remove('rv', 'is-in'); el.style.transitionDelay = ''; }, 1100);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- Split headings into words for a staggered reveal ---------- */
  const splitWords = el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
          w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
  };
  $$('.h2, .cta h2').forEach(h => h.classList.add('split'));
  $$('.split').forEach(splitWords);
  const headIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    t.classList.add(t.classList.contains('split') ? 'is-in' : 'head-in');
    $$('.split', t).forEach(h => h.classList.add('is-in'));
    headIO.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px' });
  $$('.sec__head, .cta .split').forEach(el => headIO.observe(el));

  /* ---------- Vision & Mission: leaves grow from the stem ---------- */
  const leaves = $('#leaves'), mission = $$('.mission--goals li');
  let mi = 0, mTimer, mHover = false;
  const setMission = k => { mi = k; mission.forEach((li, j) => li.classList.toggle('is-active', j === k)); };
  const cycle = () => { clearInterval(mTimer); if (!reduce) mTimer = setInterval(() => { if (!mHover) setMission((mi + 1) % mission.length); }, 2800); };
  mission.forEach((li, k) => {
    li.addEventListener('pointerenter', () => { mHover = true; setMission(k); });
    li.addEventListener('pointerleave', () => { mHover = false; });
  });
  const grow = () => {
    leaves.classList.add('is-grown');
    setTimeout(() => { leaves.classList.add('is-settled'); setMission(0); cycle(); }, reduce ? 0 : 2300);
  };
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { grow(); o.disconnect(); } }, { threshold: .3 }).observe(leaves);

  /* the sap pulse runs along each leaf's outline: from the stem corner, up both edges, meeting at the tip */
  const traceLeaf = el => {
    const w = el.offsetWidth, h = el.offsetHeight, cs = getComputedStyle(el);
    const rad = c => { const [x, y = x] = cs[`border${c}Radius`].split(' '), px = (v, d) => v.endsWith('%') ? parseFloat(v) / 100 * d : parseFloat(v) || 0; return [px(x, w), px(y, h)]; };
    const svg = $('.leaf__edge', el), [a, b] = $$('.leaf__run', el);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    if (el.classList.contains('leaf--l')) {
      const [bx, by] = rad('BottomLeft'), [tx, ty] = rad('TopRight');
      a.setAttribute('d', `M${w} ${h}L${bx} ${h}A${bx} ${by} 0 0 1 0 ${h - by}L0 0`);
      b.setAttribute('d', `M${w} ${h}L${w} ${ty}A${tx} ${ty} 0 0 0 ${w - tx} 0L0 0`);
    } else {
      const [lx, ly] = rad('TopLeft'), [rx, ry] = rad('BottomRight');
      a.setAttribute('d', `M0 ${h}L0 ${ly}A${lx} ${ly} 0 0 1 ${lx} 0L${w} 0`);
      b.setAttribute('d', `M0 ${h}L${w - rx} ${h}A${rx} ${ry} 0 0 0 ${w} ${h - ry}L${w} 0`);
    }
  };
  const edgeRO = new ResizeObserver(es => es.forEach(e => traceLeaf(e.target)));
  $$('.leaf').forEach(el => edgeRO.observe(el));

  /* drifting spores + falling leaves */
  const spores = $('#spores');
  if (!reduce) {
    for (let k = 0; k < 16; k++) {
      const s = document.createElement('i');
      const isLeaf = k % 4 === 0;
      s.className = 'spore' + (isLeaf ? ' spore--leaf' : '');
      s.style.cssText = `left:${Math.random() * 100}%;--s:${isLeaf ? 12 + Math.random() * 10 : 4 + Math.random() * 6}px;--t:${isLeaf ? 16 + Math.random() * 10 : 14 + Math.random() * 14}s;--dl:${-Math.random() * 25}s;--dx:${(Math.random() - .5) * 120}px`;
      spores.append(s);
    }
  }

  /* ---------- Pointer-driven effects (desktop only) ---------- */
  const track = (el, max, onMove) => {
    let raf;
    el.addEventListener('pointermove', e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
        if (max) {
          el.classList.add('is-tilting');
          el.style.setProperty('--ry', `${(x - .5) * max * 2}deg`);
          el.style.setProperty('--rx', `${(.5 - y) * max * 2}deg`);
        }
        onMove?.(x, y);
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  };

  if (fine && !reduce) {
    $$('.leaf').forEach(el => track(el, 5));
    $$('.sp > a').forEach(el => track(el, 8));
    $$('.wcard').forEach(el => track(el, 0));

    // spores layer follows the cursor a little
    const about = $('#about');
    about.addEventListener('pointermove', e => {
      const r = about.getBoundingClientRect();
      spores.style.translate = `${((e.clientX - r.left) / r.width - .5) * -24}px ${((e.clientY - r.top) / r.height - .5) * -16}px`;
    });

    // hero image parallax
    const media = $('.hero__media'), img = $('.hero__blob img');
    $('.hero').addEventListener('pointermove', e => {
      const r = media.getBoundingClientRect();
      img.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      img.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });

    // magnetic buttons
    $$('.btn, .hero__play, .rbtn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--bx', `${(e.clientX - r.left - r.width / 2) * .18}px`);
        b.style.setProperty('--by', `${(e.clientY - r.top - r.height / 2) * .3}px`);
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
    });
  }

  /* click ripple on buttons */
  if (!reduce) document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect(), dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    b.append(dot);
    dot.addEventListener('animationend', () => dot.remove());
  });

  /* leaf confetti */
  function burst(from) {
    if (reduce) return;
    const r = from.getBoundingClientRect(), cols = ['#3CBA96', '#3CBA96', '#D5F1E8', '#BCE9DB'];
    for (let k = 0; k < 18; k++) {
      const p = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70;
      p.className = 'burst';
      p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--c:${cols[k % 4]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 30}px;--r:${Math.random() * 540 - 270}deg`;
      document.body.append(p);
      p.addEventListener('animationend', () => p.remove());
    }
  }

  /* ---------- Scroll-linked: progress bar, back-to-top, image parallax ---------- */
  const prog = $('#progress'), top = $('#totop');
  const hero = $('.hero'), spImgs = $$('.sp__img'), heads = $$('.sec__head');
  // -0.5 (element above centre) … 0.5 (below), or null when off-screen
  const offset = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight ? (r.top + r.height / 2 - innerHeight / 2) / innerHeight : null; };
  let ticking = false;
  const onFrame = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    prog.style.setProperty('--p', p);
    top.style.setProperty('--p', p);
    top.classList.toggle('is-on', scrollY > innerHeight * .8);
    if (!reduce) {
      // hero: photo sinks slower than the page, copy lifts and fades as it leaves
      const hs = Math.min(Math.max(scrollY / hero.offsetHeight, 0), 1);
      hero.style.setProperty('--hs', hs.toFixed(3));
      // gentle depth: species photos drift inside their frames, headings float slightly
      spImgs.forEach(el => { const t = offset(el); if (t !== null) el.style.setProperty('--sy', `${(t * -18).toFixed(1)}px`); });
      heads.forEach(el => { const t = offset(el); if (t !== null) el.style.setProperty('--hy', `${(t * 24).toFixed(1)}px`); });
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }, { passive: true });
  addEventListener('resize', onFrame);
  onFrame();

  /* Footer: entrance + cursor-following glow */
  const ftr = $('.ftr');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ftr.classList.add('is-in'); o.disconnect(); } }, { threshold: .15 }).observe(ftr);
  if (fine && !reduce) {
    const glow = $('.ftr__glow'), mark = $('.ftr__mark');
    ftr.addEventListener('pointermove', e => {
      const r = ftr.getBoundingClientRect();
      glow.style.setProperty('--gx', `${e.clientX - r.left}px`);
      glow.style.setProperty('--gy', `${e.clientY - r.top}px`);
      const m = mark.getBoundingClientRect();
      mark.style.setProperty('--mx', `${e.clientX - m.left}px`);
    });
  }

  $('#yr').textContent = new Date().getFullYear();
}
