import { getPaperFiles } from '../../../../../lib/research';
import { getProducts } from '../../../../../lib/products';

/* PDFs uploaded in Sanity, served from the site's own address so the lead form (app/api/lead) and the
   Google Apps Script that emails them only ever deal with nutranovel.com/assets/docs/… links:
     /assets/docs/papers/<file name>.pdf        → publication or poster PDF
     /assets/docs/brochures/<product>-brochure.pdf → product brochure
   Files still in public/assets/docs are served directly and never reach this route. */
export const revalidate = 300;

export async function GET(req, { params }) {
  const { kind, file } = await params;
  const m = /^([a-z0-9-]+)\.pdf$/.exec(file);
  let url = '';
  if (m && kind === 'papers') url = (await getPaperFiles())[m[1]] || '';
  if (m && kind === 'brochures') url = (await getProducts()).find(p => `${p.route}-brochure` === m[1])?.brochureUrl || '';
  if (!url) return new Response('Not found', { status: 404 });
  const pdf = await fetch(url, { cache: 'no-store' });
  if (!pdf.ok) return new Response('Not found', { status: 404 });
  return new Response(pdf.body, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${file}"`,
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}
