/* Nutranovel — lead form for brochure / catalogue downloads on the product pages (same flow as the home page) */
export default function init() {
  const { $, $$ } = window.NN;
  const lead = $('#lead'), form = $('#leadForm'), done = $('#leadDone'), file = $('#leadFile');
  if (!lead) return;
  let req = null;
  const startDownload = href => { const a = document.createElement('a'); a.href = href; a.download = ''; document.body.append(a); a.click(); a.remove(); };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    const href = t.getAttribute('href');
    req = { doc: t.dataset.lead, href: href && href !== '#' ? href : null };
    $('#leadDoc').textContent = req.doc;
    form.hidden = false; done.hidden = true;
    form.reset();
    $$('.lead__f', form).forEach(f => f.classList.remove('is-err'));
    lead.showModal();
    form.elements.name.focus();
  });
  $$('[data-lead-close]', lead).forEach(b => b.addEventListener('click', () => lead.close()));
  lead.addEventListener('click', e => { if (e.target === lead) lead.close(); });  // backdrop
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
        body: JSON.stringify({ ...data, document: req.doc, page: location.pathname }) });
      emailed = Boolean((await r.json()).emailed);
    } catch {}  // never block the download on a network hiccup
    btn.disabled = false;
    form.reset();
    form.hidden = true; done.hidden = false;
    if (req.href) {
      $('#leadMsg').textContent = `Your ${req.doc} download has started.`;
      file.hidden = false; file.href = req.href;
      startDownload(req.href);
    } else if (emailed) {
      $('#leadMsg').textContent = `Thanks, ${data.name.split(' ')[0]}. We've emailed the ${req.doc} to ${data.email}. Please check your inbox (and spam folder).`;
      file.hidden = true;
    } else {
      $('#leadMsg').textContent = `Thanks, ${data.name.split(' ')[0]}. Our team will email you the ${req.doc} shortly.`;
      file.hidden = true;
    }
  });
}
