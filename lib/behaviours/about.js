/* Nutranovel — About Us page: in-page nav, counters, parallax, board viewer, location map, careers */
export default function init() {
  const { $, $$, reduce, fine, toast } = window.NN;

  /* Sticky in-page nav: highlight the section in view, slide the pill behind it */
  const nav = $('#abn'), ink = $('.abn__ink'), links = $$('.abn a');
  if (nav) {
  const moveInk = a => {
    ink.style.left = `${a.offsetLeft}px`;
    ink.style.width = `${a.offsetWidth}px`;
    const box = nav.firstElementChild;
    if (a.offsetLeft < box.scrollLeft || a.offsetLeft + a.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollTo({ left: a.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
  };
  const setOn = id => links.forEach(a => { const on = a.hash === `#${id}`; a.classList.toggle('is-on', on); if (on) moveInk(a); });
  const secs = links.map(a => $(a.hash)).filter(Boolean);
  const spy = () => {
    const y = innerHeight * .35;
    let cur = secs[0];
    secs.forEach(s => { if (s.getBoundingClientRect().top <= y) cur = s; });
    setOn(cur.id);
  };
  addEventListener('scroll', () => requestAnimationFrame(spy), { passive: true });
  addEventListener('resize', spy);
  spy();
  }

  /* Count-up for the year badges */
  const count = el => {
    const to = +el.dataset.count, from = to - 18, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(from + (to - from) * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if (!reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); io.unobserve(e.target); } }), { threshold: .6 });
    $$('[data-count]').forEach(el => io.observe(el));
  }

  /* Gentle parallax on the partnerships band */
  const prt = $('.prt__media img');
  if (prt && !reduce) {
    const par = () => { const r = prt.parentElement.parentElement.getBoundingClientRect(); prt.style.setProperty('--py', `${(r.top + r.height / 2 - innerHeight / 2) * -0.08}px`); };
    addEventListener('scroll', () => requestAnimationFrame(par), { passive: true });
    par();
  }

  /* Board of Directors: photos stay black & white and turn to colour on hover (26.11.26: colour switch removed) */
  const grid = $('#bodGrid');
  if (grid) {
  /* Card tilt */
  if (fine && !reduce) $$('.bod__btn').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.setProperty('--ry', `${x * 8}deg`); c.style.setProperty('--rx', `${y * -8}deg`);
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
  });

  /* Board viewer dialog */
  const people = $$('.bod__btn').map(b => ({ src: $('img', b).dataset.full || $('img', b).src, thumb: $('img', b), name: $('.bod__meta h3', b).textContent, role: $('.bod__meta span', b).textContent }));
  const dlg = $('#bodx'), img = $('#bodxImg'), ph = img.parentNode;
  let at = 0, opener = null;
  /* Photos are swapped only once downloaded and decoded, and the old photo stays behind the new one while it fades in
     (no blank background showing between photos). The previous and next photos are fetched ahead. */
  const ready = new Map();
  const load = src => {
    if (!ready.has(src)) ready.set(src, new Promise(res => {
      const im = new Image(); im.src = src;
      (im.decode ? im.decode() : new Promise((ok, no) => { im.onload = ok; im.onerror = no; })).then(() => res(true), () => res(false));
    }));
    return ready.get(src);
  };
  const put = (src, fade) => {
    const old = img.currentSrc || img.getAttribute('src');
    ph.style.backgroundImage = fade && old ? `url("${old}")` : '';
    if (fade) { img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap'); }
    img.src = src;
  };
  const show = i => {
    at = (i + people.length) % people.length;
    const p = people[at], want = at, fade = dlg.open;
    load(p.src).then(ok => { if (want === at && img.getAttribute('src') !== p.src) put(ok ? p.src : p.thumb.currentSrc || p.src, fade && ok); });
    // not ready yet: show the small photo already on the page straight away, then upgrade when the big one arrives
    if (!fade) { if (p.thumb.complete && p.thumb.naturalWidth) put(p.thumb.currentSrc || p.thumb.src, false); else { ph.style.backgroundImage = ''; img.removeAttribute('src'); } }
    [1, -1].forEach(d => load(people[(at + d + people.length) % people.length].src));
    img.alt = p.name;
    $('#bodxName').textContent = p.name;
    $('#bodxRole').textContent = p.role;
    $('#bodxCount').textContent = `${at + 1} / ${people.length}`;
  };
  const close = () => { dlg.close(); };
  $$('.bod__btn').forEach(b => b.addEventListener('click', () => { opener = b; show(+b.dataset.i); dlg.showModal(); document.body.style.overflow = 'hidden'; }));
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; opener?.focus(); });
  $('#bodxClose').addEventListener('click', close);
  $('#bodxPrev').addEventListener('click', () => show(at - 1));
  $('#bodxNext').addEventListener('click', () => show(at + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }

  /* Locations: pick a card, the map follows */
  const cards = $$('.loc__card'), frame = $('#locFrame'), map = $('#locMap'), pin = $('#locPin b');
  if (frame) {
  const pick = (c, focus) => {
    if (c.classList.contains('is-on')) return;
    cards.forEach(x => { const on = x === c; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    if (focus) c.focus();
    const city = $('.loc__city', c).textContent;
    map.classList.add('is-loading');
    frame.title = `Map: ${($('h3', c) || {}).textContent || 'Nutranovel'}, ${city}`;
    frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(c.dataset.q)}&z=14&output=embed`;
    pin.textContent = city;
  };
  frame.addEventListener('load', () => map.classList.remove('is-loading'));
  cards.forEach((c, i) => {
    c.addEventListener('click', e => { if (!e.target.closest('a')) pick(c); });
    c.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { if (e.target === c) { e.preventDefault(); pick(c); } }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick(cards[(i + 1) % cards.length], true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick(cards[(i - 1 + cards.length) % cards.length], true); }
    });
  });

  $$('[data-loc]').forEach(a => a.addEventListener('click', () => pick(cards[+a.dataset.loc])));
  }

  /* Careers: cursor glow + copy email */
  const car = $('.car__card'), glow = $('.car__glow');
  if (car) {
  if (fine && !reduce) car.addEventListener('pointermove', e => {
    const r = car.getBoundingClientRect();
    glow.style.setProperty('--gx', `${e.clientX - r.left}px`); glow.style.setProperty('--gy', `${e.clientY - r.top}px`);
  });
  $('#copyMail').addEventListener('click', async e => {
    const mail = e.currentTarget.dataset.mail;
    try { await navigator.clipboard.writeText(mail); toast(`Copied ${mail}`); }
    catch { toast(mail); }
  });
  }
}
