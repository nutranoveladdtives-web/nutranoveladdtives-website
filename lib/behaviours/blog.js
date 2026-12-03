/* Blog: listing search + topic filter; article contents highlight + share */
export default function init() {
  const { $, $$, toast } = window.NN;

  /* ---------- listing ---------- */
  const grid = $('#bGrid');
  if (grid) {
    const cards = [...$$('[data-q]')], chips = $$('.bchips button'), input = $('#bSearch'), empty = $('#bEmpty');
    let cat = 'all';
    const apply = () => {
      const q = (input.value || '').trim().toLowerCase();
      let shown = 0;
      cards.forEach(c => {
        const ok = (cat === 'all' || c.dataset.cat === cat) && (!q || c.dataset.q.includes(q));
        c.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown > 0;
    };
    chips.forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.cat;
      chips.forEach(c => { c.classList.toggle('is-on', c === b); c.setAttribute('aria-pressed', c === b); });
      apply();
    }));
    input.addEventListener('input', () => {
      apply();
      if (input.value.trim()) $('#articles').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    // ?q= deep link from the site search
    const q0 = new URLSearchParams(location.search).get('q');
    if (q0) { input.value = q0; apply(); }
  }

  /* ---------- article: highlight the section being read ---------- */
  const toc = $('#bToc');
  if (toc) {
    const links = $$('a', toc), map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const heads = [...map.keys()].map(id => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      const y = scrollY + innerHeight * .25;
      let cur = heads[0];
      heads.forEach(h => { if (h.getBoundingClientRect().top + scrollY <= y) cur = h; });
      links.forEach(a => a.classList.toggle('is-on', a === map.get(cur && cur.id)));
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    // opening "References" from the contents list
    links.forEach(a => a.addEventListener('click', () => { const t = document.getElementById(a.getAttribute('href').slice(1)); if (t && t.tagName === 'DETAILS') t.open = true; }));
  }

  /* ---------- share ---------- */
  const share = $('.bshare');
  if (share) {
    const url = encodeURIComponent(location.href.split('#')[0]), text = encodeURIComponent(share.dataset.title);
    const hrefs = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    };
    $$('[data-share]', share).forEach(el => {
      const k = el.dataset.share;
      if (hrefs[k]) el.href = hrefs[k];
      else el.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(location.href.split('#')[0]); toast('Link copied to clipboard.'); }
        catch { toast('Copy failed — please copy the address bar link.'); }
      });
    });
  }
}
