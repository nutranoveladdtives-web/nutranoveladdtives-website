// Lead capture for catalogue / brochure downloads and scientific-paper requests.
// Every lead is written to the Vercel function logs. Set LEAD_WEBHOOK_URL in the
// Vercel project (e.g. a Google Sheets / Zapier / Make webhook) to also forward it there.
const clip = (v, n) => String(v || '').trim().slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  if (body.website) return res.status(200).json({ ok: true });  // honeypot: silently drop bots

  const lead = {
    name: clip(body.name, 100),
    email: clip(body.email, 150),
    phone: clip(body.phone, 20),
    company: clip(body.company, 120),
    document: clip(body.document, 200),
    // only our own papers can be requested by email; anything else is dropped
    file: /^\/assets\/docs\/papers\/[a-z0-9-]+\.pdf$/.test(String(body.file || '')) ? body.file : '',
    page: clip(body.page, 120),
    at: new Date().toISOString(),
  };
  if (lead.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return res.status(400).json({ ok: false, error: 'Name and a valid email are required.' });
  }

  console.log('[lead]', JSON.stringify(lead));
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEAD_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
    } catch (err) { console.error('[lead] webhook failed', err.message); }
  }
  return res.status(200).json({ ok: true });
};
