/* Scientific Publications: year filter + "email me the paper" lead form */
export default function init() {
  const { $, $$, toast } = window.NN;

  /* Year filter */
  const chips = $$('.spf button'), cards = $$('.spc');
  chips.forEach(b => b.addEventListener('click', () => {
    chips.forEach(c => { c.classList.toggle('is-on', c === b); c.setAttribute('aria-pressed', c === b); });
    const y = b.dataset.y;
    let n = 0;
    cards.forEach(c => {
      const show = y === 'all' || c.dataset.year === y;
      c.hidden = !show;
      if (show) {  // keep the left/right zig-zag among the visible cards
        c.classList.toggle('spc--l', n % 2 === 0); c.classList.toggle('spc--r', n % 2 === 1); n++;
        c.classList.add('is-in');
      }
    });
  }));

  /* Lead form: clicking a title, keyword or "Request Full Paper" asks for details; scientific papers are then emailed automatically (magazines are sent manually by the sales team) */
  const lead = $('#lead'), form = $('#leadForm'), done = $('#leadDone');
  if (!lead) return;
  let req = null;
  try { localStorage.removeItem('nn-lead'); } catch {}  // details are never remembered; clear what older versions saved
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    req = { doc: t.dataset.lead, file: t.dataset.file || t.getAttribute('href') };
    $('#leadDoc').textContent = req.doc;
    form.hidden = false; done.hidden = true;
    form.reset();  // always start with an empty form
    $$('.lead__f', form).forEach(f => f.classList.remove('is-err'));
    lead.showModal();
    form.elements.name.focus();
  });
  $$('[data-lead-close]', lead).forEach(b => b.addEventListener('click', () => lead.close()));
  lead.addEventListener('click', e => { if (e.target === lead) lead.close(); });
  const checks = {
    name: v => v.length >= 2,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    phone: v => !v || /^[+\d][\d\s()-]{6,19}$/.test(v),
  };
  form.addEventListener('input', e => { const f = e.target.closest('.lead__f'); if (f) f.classList.remove('is-err'); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries(['name', 'email', 'phone', 'company', 'website'].map(k => [k, form.elements[k].value.trim()]));
    let first = null;
    Object.entries(checks).forEach(([k, ok]) => {
      const bad = !ok(data[k]);
      form.elements[k].closest('.lead__f').classList.toggle('is-err', bad);
      if (bad && !first) first = form.elements[k];
    });
    if (first) { first.focus(); return; }
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    let emailed = false;
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, document: req.doc.slice(0, 200), file: '/' + String(req.file || '').replace(/^\//, ''), page: location.pathname }) });
      emailed = Boolean((await r.json().catch(() => ({}))).emailed);
    } catch { toast('Network hiccup — please try again in a moment.'); btn.disabled = false; return; }
    btn.disabled = false;
    form.reset();
    form.hidden = true; done.hidden = false;
    const what = lead.dataset.what || 'full paper';
    $('#leadMsg').textContent = emailed
      ? `Thank you, ${data.name.split(' ')[0]}. We've emailed the ${what} to ${data.email}. Please check your inbox (and spam folder).`
      : `Thank you, ${data.name.split(' ')[0]}. Our team will email the ${what} to ${data.email} shortly.`;
  });

  /* Posters: enlarge the advert preview */
  const zoom = $('#psZoom');
  if (zoom) {
    $$('[data-zoom]').forEach(b => b.addEventListener('click', () => { $('img', zoom).src = b.dataset.zoom; $('img', zoom).alt = $('img', b).alt; zoom.showModal(); }));
    $('.pszoom__x', zoom).addEventListener('click', () => zoom.close());
    zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
  }
}
