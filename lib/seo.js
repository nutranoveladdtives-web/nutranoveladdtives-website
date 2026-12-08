import { SITE_NAME } from './site';

// Share card (WhatsApp, LinkedIn …): logo and tagline on the loader's mint background.
const DEFAULT_IMAGE = '/assets/img/og-share-2.jpg';

/* Per-page <head> tags: title, description and the Open Graph / Twitter share card. */
export function pageMeta({ title, description, path = '/', ogTitle, ogDescription, image = DEFAULT_IMAGE, robots }) {
  return {
    title,
    description,
    ...(robots ? { robots } : { alternates: { canonical: path } }),
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: ogTitle || title,
      description: ogDescription || description,
      url: path,
      images: [image],
    },
    twitter: { card: 'summary_large_image' },
  };
}
