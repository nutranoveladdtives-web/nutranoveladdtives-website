'use client';
import { useEffect } from 'react';

/* Runs the page's interaction scripts (menus, sliders, forms …) once the page is on screen.
   Order matters: "chrome" sets up window.NN, which the page scripts use. */
const LOAD = {
  chrome: () => import('../lib/behaviours/chrome'),
  home: () => import('../lib/behaviours/home'),
  about: () => import('../lib/behaviours/about'),
  blog: () => import('../lib/behaviours/blog'),
  dn: () => import('../lib/behaviours/dn'),
  lead: () => import('../lib/behaviours/lead'),
  news: () => import('../lib/behaviours/news'),
  product: () => import('../lib/behaviours/product'),
  pubs: () => import('../lib/behaviours/pubs'),
  research: () => import('../lib/behaviours/research'),
  sol: () => import('../lib/behaviours/sol'),
  search: () => import('../lib/behaviours/search'),
};

export default function Behaviour({ scripts }) {
  useEffect(() => {
    let live = true;
    (async () => {
      const mods = await Promise.all(scripts.map(n => LOAD[n]()));
      if (live) mods.forEach(m => m.default());
    })();
    return () => { live = false; };
  }, [scripts]);
  return null;
}
