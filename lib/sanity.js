/* Reads content edited in Sanity (About Us, blog, products, publications, posters, distribution, contact details). Editors use the studio at https://nutranovel.sanity.studio
   (code in studio/). The dataset is public, so no token is needed; pages refresh from Sanity every REVALIDATE seconds. */
export const projectId = 'wfzeljmg';
export const dataset = 'production';
export const REVALIDATE = 300;

export async function sanity(query, params = {}) {
  const u = new URL(`https://${projectId}.apicdn.sanity.io/v2025-02-19/data/query/${dataset}`);
  u.searchParams.set('query', query);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(`$${k}`, JSON.stringify(v));
  const r = await fetch(u, { next: { revalidate: REVALIDATE, tags: ['sanity'] } });
  if (!r.ok) throw new Error(`Sanity ${r.status}: ${await r.text()}`);
  return (await r.json()).result;
}

/* Image URL from a Sanity image field. w/h crop around the editor's hotspot. */
export function img(image, { w, h, q = 80, fit } = {}) {
  const ref = image?.asset?._ref || image?.asset?._id;
  if (!ref) return '';
  const [, id, dims, ext] = ref.split('-');
  const u = new URL(`https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dims}.${ext}`);
  if (w) u.searchParams.set('w', w);
  if (h) u.searchParams.set('h', h);
  if (w && h) {
    u.searchParams.set('fit', 'crop');
    if (image.hotspot) {
      u.searchParams.set('crop', 'focalpoint');
      u.searchParams.set('fp-x', image.hotspot.x.toFixed(3));
      u.searchParams.set('fp-y', image.hotspot.y.toFixed(3));
    }
  }
  if (fit && !(w && h)) u.searchParams.set('fit', fit);
  u.searchParams.set('q', q);
  u.searchParams.set('auto', 'format');
  return u.toString();
}

/* CSS object-position from the editor's hotspot, for images cropped by CSS. */
export const focus = image => (image?.hotspot ? `${(image.hotspot.x * 100).toFixed(1)}% ${(image.hotspot.y * 100).toFixed(1)}%` : undefined);
