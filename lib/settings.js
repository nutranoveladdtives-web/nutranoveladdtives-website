import { cache } from 'react';
import { sanity } from './sanity';

/* Contact details edited in Sanity ("Site settings"). The defaults keep the site working if Sanity can't be reached. */
const DEFAULTS = {
  phone: '+91 98926 27362',
  salesEmail: 'sales@nutranovel.com',
  hrEmail: 'hr@nutranovel.com',
  address: 'Babosa Industrial Park, A-8, Building A, B, C, Bhiwandi, Maharashtra 421302, India',
  linkedin: 'https://www.linkedin.com/company/70073176',
};

export const getSettings = cache(async () => {
  let s = null;
  try { s = await sanity('*[_id == "siteSettings"][0]{phone, salesEmail, hrEmail, address, linkedin}'); } catch (e) { console.error('[settings]', e.message); }
  const out = { ...DEFAULTS };
  for (const [k, v] of Object.entries(s || {})) if (typeof v === 'string' && v.trim()) out[k] = v.trim();
  return out;
});

/* "+91 98926 27362" -> "tel:+919892627362" */
export const tel = phone => 'tel:' + phone.replace(/[^+\d]/g, '');
