// Lead capture for catalogue / brochure downloads, scientific-paper requests and newsletter sign-ups.
// Every lead is written to the Vercel function logs. Set LEAD_WEBHOOK_URL in the Vercel project
// (the Google Apps Script web app in setup/google-sheet-leads.gs) to log it to the sheet and email sales@nutranovel.com.
import { BROCHURE_PDFS } from '../../../lib/brochures';
import { getProducts } from '../../../lib/products';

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
    // only our own papers can be requested by email; anything else is dropped
    file: /^\/assets\/docs\/papers\/[a-z0-9-]+\.pdf$/.test(String(body.file || '')) ? body.file : '',
    page: clip(body.page, 120),
    at: new Date().toISOString(),
  };
  if (lead.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return Response.json({ ok: false, error: 'Name and a valid email are required.' }, { status: 400 });
  }

  // catalogue / brochure requests: attach the matching PDF (looked up here, never taken from the browser)
  if (!lead.file && BROCHURE_PDFS[lead.document]) lead.file = BROCHURE_PDFS[lead.document];
  if (!lead.file) {
    try { lead.file = (await getProducts()).find(p => p.brochure === lead.document)?.brochurePath || ''; } catch (err) { console.error('[lead] products', err.message); }
  }

  console.log('[lead]', JSON.stringify(lead));
  let emailed = false;
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
      // the Apps Script answers { ok, sent }: sent is true once the PDF has gone to the visitor
      if (lead.file && r.ok) emailed = Boolean((await r.json().catch(() => ({}))).sent);
    } catch (err) { console.error('[lead] webhook failed', err.message); }
  }
  // `emailed` tells the form whether the PDF is on its way to the visitor
  return Response.json({ ok: true, emailed });
}
