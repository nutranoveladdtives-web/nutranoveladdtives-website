/* Nutranovel — footer newsletter: sends the sign-up to /api/lead (same inbox / sheet as other leads).
   Runs in the capture phase so it replaces the older, display-only handlers on every page. */
export default function init() {
  const ok = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  document.addEventListener('submit', async e => {
    const form = e.target;
    if (!form || form.id !== 'news') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const input = form.querySelector('input[type=email]'), msg = form.querySelector('.news__msg'), btn = form.querySelector('button');
    const email = (input.value || '').trim();
    const say = (text, good) => { if (msg) { msg.className = 'news__msg ' + (good ? 'is-ok' : 'is-err'); msg.textContent = text; } };
    if (!ok(email)) { say('Please enter a valid email address.', false); input.focus(); return; }
    btn.disabled = true;
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Newsletter subscriber', email, document: 'Newsletter sign-up (Product Updates)', page: location.pathname }) });
      if (!r.ok) throw new Error(r.status);
      say('Thank you — you’re on the list.', true);
      form.reset();
    } catch {
      say('Sorry, that didn’t go through. Please try again in a moment.', false);
    }
    btn.disabled = false;
  }, true);
}
