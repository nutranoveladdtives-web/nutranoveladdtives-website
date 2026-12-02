"""Builds posters.html.

    python3 setup/build_posters.py

Text comes word-for-word from the "Poster" section of "Scientific Publications , Poster and Blogs.docx".
"View Advertisement" opens the lead form; the magazine PDF is then emailed (same flow as the papers).
The PDF lives in assets/docs/papers/ so the existing email rule in api/lead.js and the Apps Script covers it.
"""
import re
import sys

sys.path.insert(0, 'setup')
import chrome  # noqa: E402
from chrome import parts, mark_active  # noqa: E402

POSTERS = [  # in the order given in the corrections doc
    dict(year='2025', venue='Gulf Agriculture', issn='1151-8407',
         text='ProKooL promotion in an international agricultural trade magazine.', pages=['Page- 10'],
         doc='Gulf Agriculture (September- October 2025) — ProKooL advertisement, page 10',
         file='assets/docs/papers/gulf-agriculture-2025-sep-oct.pdf',
         cover='assets/img/posters/gulf-agriculture-2025-sep-oct-cover.jpg',
         ad='assets/img/posters/prokool-gulf-agriculture-ad.jpg', ad_alt='ProKooL advertisement',
         product=('prokool.html', 'ProKooL®')),
    dict(year='2026', venue='Livestock &amp; Poultry Middle East &amp; Asia', issn=None,
         text='Product advertisement for ProKooL® and Editorial feature on Lamissure® in an international livestock and poultry industry magazine.',
         pages=['Page- 9', 'Page – 23'],
         doc='Livestock & Poultry Middle East & Asia (2026) — ProKooL advertisement, page 9; Lamissure editorial, page 23',
         file='assets/docs/papers/livestock-poultry-mea-2026.pdf',
         cover=None,
         ad='assets/img/posters/lamissure-livestock-poultry-mea-2026.jpg', ad_alt='Lamissure® editorial feature',
         product=('lamissure.html', 'Lamissure®')),
]

ICONS = '''    <symbol id="ps-mag" viewBox="0 0 32 32"><path d="M6 5h14l6 6v16H6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 5v6h6M10 15h12M10 19h12M10 23h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ps-page" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 12h7M9 16h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
    <symbol id="ps-zoom" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 15.5L20 20M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="sp-mail" viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 9l11 8 11-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
'''


def item(p):
    prod_href, prod_name = p['product']
    cover = f'<figure class="psi__cover"><img src="{p["cover"]}" alt="Cover of {p["venue"]}" loading="lazy"></figure>' if p['cover'] else ''
    kick = f'<p class="psi__kick"><svg><use href="#ps-mag"/></svg>ISSN {p["issn"]}</p>' if p['issn'] else ''
    pages = ''.join(f'<p class="psi__pg"><svg><use href="#ps-page"/></svg>{pg}</p>' for pg in p['pages'])
    return f'''
    <article class="psi rv">
      <div class="psi__stage{'' if p['cover'] else ' psi__stage--solo'}">
        {cover}
        <figure class="psi__ad">
          <button type="button" class="psi__zoom" data-zoom="{p['ad']}" aria-label="Enlarge the advertisement preview">
            <img src="{p['ad']}" alt="{p['ad_alt']} in {p['venue']}" loading="lazy">
            <span class="psi__zoomic"><svg><use href="#ps-zoom"/></svg></span>
          </button>
        </figure>
        <span class="psi__yr" aria-label="Published {p['year']}"><b>{p['year'][:2]}</b><b>{p['year'][2:]}</b></span>
      </div>
      <div class="psi__card">
        {kick}
        <h2 class="psi__t"><button type="button" data-lead="{p['doc']}" data-file="{p['file']}">{p['venue']}</button></h2>
        <p class="psi__x">{p['text']}</p>
        <div class="psi__pgs">{pages}</div>
        <div class="psi__ctas">
          <button class="psi__get" type="button" data-lead="{p['doc']}" data-file="{p['file']}"><svg><use href="#sp-mail"/></svg>View Advertisement</button>
          <a class="btn btn--line" href="{prod_href}">Explore {prod_name} <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </article>'''


def build():
    idx = open('index.html', encoding='utf8').read()
    sprite, header, footer = parts(idx)
    chrome.ACTIVE['posters.html'] = 'Knowledge Hub'
    header = mark_active(header, 'posters.html')
    sprite = sprite.replace('  </defs>\n</svg>', ICONS + '  </defs>\n</svg>')
    lead = re.search(r'<dialog class="lead".*?</dialog>', idx, re.S)[0]
    lead = (lead.replace('<dialog class="lead" id="lead"', '<dialog class="lead" id="lead" data-what="magazine"')
                .replace('<svg class="ic"><use href="#i-down"/></svg></span>\n    <h3 class="lead__t" id="leadTitle">Download <span id="leadDoc">Product Catalogue</span></h3>',
                         '<svg class="ic"><use href="#sp-mail"/></svg></span>\n    <h3 class="lead__t" id="leadTitle">View the Advertisement</h3>\n    <p class="lead__doc" id="leadDoc"></p>')
                .replace('Share a few details and our team will email it to you shortly.', 'Share a few details and we’ll email you the PDF of the magazine.')
                .replace('Submit', 'Email Me the Magazine'))
    lead = re.sub(r'\s*<a class="btn btn--solid btn--block" id="leadFile".*?</a>', '', lead, flags=re.S)
    assert 'Email Me the Magazine' in lead and 'leadFile' not in lead and 'lead__doc' in lead
    cta = re.search(r'<section class="sec sec--tight" id="contact">.*?</section>', idx, re.S)[0].replace('id="contact"', 'id="help"')
    items = ''.join(item(p) for p in POSTERS)

    main = f'''<main id="main">

<!-- ============ BANNER ============ -->
<section class="psh" id="top" data-hero>
  <div class="psh__bg" aria-hidden="true"><span class="psh__orb psh__orb--a"></span><span class="psh__orb psh__orb--b"></span><span class="psh__grid"></span></div>
  <div class="wrap psh__in">
    <nav class="ps-crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="scientific-publications.html">Knowledge Hub</a><span aria-hidden="true">/</span><span>Posters</span></nav>
    <h1 class="psh__h up" style="--d:2">Posters</h1>
    <p class="psh__sub up" style="--d:3">Featured at GA, Livestock &amp; Poultry</p>
  </div>
</section>

<!-- ============ POSTERS ============ -->
<section class="psl" id="posters">
  <div class="wrap">{items}
  </div>
</section>

<!-- ============ HELP CTA (same as the home page) ============ -->
{cta}

</main>
'''
    zoom = '''<dialog class="pszoom" id="psZoom" aria-label="Advertisement preview"><button class="icon-btn pszoom__x" type="button" aria-label="Close"><svg class="ic"><use href="#i-close"/></svg></button><img alt=""></dialog>'''
    head = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Posters — Knowledge Hub — Nutranovel Additives</title>
  <meta name="description" content="Nutranovel Additives features in trade magazines and at livestock and poultry events.">
  <meta name="theme-color" content="#0B3A33">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=61">
  <link rel="stylesheet" href="assets/css/pubs.css?v=4">
  <link rel="stylesheet" href="assets/css/posters.css?v=2">
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="sp-page ps-page">

'''
    tail = f'''

<a class="totop" id="totop" href="#top" aria-label="Back to top"><svg class="totop__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="ic ic--sm totop__ic"><use href="#i-arrow"/></svg></a>
{lead}
{zoom}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/chrome.js?v=9" defer></script>
<script src="assets/js/pubs.js?v=4" defer></script>
</body>
</html>
'''
    page = head + sprite + '\n\n<a class="skip" href="#main">Skip to content</a>\n<div class="progress" id="progress" aria-hidden="true"></div>\n\n' + header + main + '\n' + footer + tail
    open('posters.html', 'w', encoding='utf8').write(page)
    print('built posters.html')


if __name__ == '__main__':
    build()
