// Lead capture for catalogue / brochure requests, scientific-paper and magazine requests and newsletter sign-ups.
// Every lead is written to the Vercel function logs. Set LEAD_WEBHOOK_URL in the Vercel project
// (the Google Apps Script web app in setup/google-sheet-leads.gs) to log it to the sheet and email sales@nutranovel.com.
// Scientific papers are emailed to the visitor automatically (client's request, 2026-12-09). Catalogues, brochures
// and magazines are NOT: the sales team sends those manually from the lead (client's request, 2026-12-07).

const clip = (v, n) => String(v || '').trim().slice(0, n);

export async function POST(req) {
  let body = {};
  try { body = await req.json(); } catch { body = {}; }
  if (body.website) return Response.json({ ok: true });  // honeypot: silently drop bots

  const lead = {
    name: clip(body.name, 100),
    email: clip(body.email, 150),
    phone: clip(body.phone, 20),
    company: clip(body.company, 120),
    document: clip(body.document, 200),
    // only our own scientific papers are emailed automatically; anything else is dropped
    file: /^\/assets\/docs\/papers\/[a-z0-9-]+\.pdf$/.test(String(body.file || '')) ? body.file : '',
    page: clip(body.page, 120),
    at: new Date().toISOString(),
  };
  if (lead.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return Response.json({ ok: false, error: 'Name and a valid email are required.' }, { status: 400 });
  }

  console.log('[lead]', JSON.stringify(lead));
  let emailed = false;
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
      // the Apps Script answers { ok, sent }: sent is true once the paper has gone to the visitor
      if (lead.file && r.ok) emailed = Boolean((await r.json().catch(() => ({}))).sent);
    } catch (err) { console.error('[lead] webhook failed', err.message); }
  }
  return Response.json({ ok: true, emailed });
}
