"""Builds scientific-publications.html.

    python3 setup/build_pubs.py

Year, journal, title and keywords come word-for-word from "Scientific Publications , Poster and Blogs.docx";
authors are read off the first page of each paper. Clicking a title or keyword opens the lead form, and the
paper is emailed once the form is sent (see api/lead.js and setup/google-sheet-leads.gs).
"""
import re
import sys

sys.path.insert(0, 'setup')
from chrome import parts, mark_active  # noqa: E402

PAPERS = [  # newest first
    dict(year='2026', journal='Animal Bioscience',
         title='Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers',
         tags=['Avian Pathogenic Escherichia coli', 'Broilers', 'Growth Performance', 'Hematology', 'Phytogenic Botanical Blend', 'Prophylactic'],
         authors='Guha A. A., Barsinge P. H., Junnuru B. C., Kini A. C.',
         file='assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf',
         img='assets/img/pp/lamissureplus-b1.jpg', alt='Bacterial colonies growing in a petri dish'),
    dict(year='2026', journal='International Journal of Advanced Biochemistry Research',
         title='Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler',
         tags=['Phytogenic botanical blend', 'broiler', 'conventional synbiotic', 'mucin', 'goblet cells', 'tight junction proteins'],
         authors='Junnuru B. C., Barsinge P. H., Guha A. A., Kini A. C.',
         file='assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf',
         img='assets/img/pp/lamissureplus-b2.jpg', alt='Researcher examining samples under a microscope'),
    dict(year='2025', journal='International Journal of Advanced Biochemistry Research',
         title='Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler',
         tags=['Bioactive botanical blend', 'standard symbiotic', 'broilers', 'villus height to crypt depth ratio', 'carcass traits', 'gut health'],
         authors='Barsinge P. H., Guha A. A., Junnuru B. C., Merchant H. T., Kini A. C.',
         file='assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf',
         img='assets/img/pp/lamissure-b1.jpg', alt='Laboratory microscope'),
    dict(year='2025', journal='Agricultural Science Digest',
         title='Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers',
         tags=['Broiler chicks', 'Growth performance', 'Haematological parameters', 'Heat stress', 'HSP70', 'Stress biomarkers'],
         authors='Merchant H. T., Barsinge P. H., Junnuru B. C., Guha A. A., Kini A. C.',
         file='assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf',
         img='assets/img/prokool/benefit-sol.jpg', alt='Hens drinking from a water basin'),
    dict(year='2024', journal='International Journal of Poultry Science',
         title='The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers',
         tags=['Broiler chicks', 'growth performance', 'heat stress', 'hematological parameters', 'HSP70', 'stress biomarkers'],
         authors='Junnuru B., Merchant H., Barsinge P., Kini A., Suryawanshi D.',
         file='assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf',
         img='assets/img/prokool/broilers.jpg', alt='A flock of broiler chickens'),
]

ICONS = '''    <symbol id="sp-atom" viewBox="0 0 32 32"><circle cx="16" cy="16" r="2.6" fill="currentColor"/><ellipse cx="16" cy="16" rx="13" ry="5.2" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(60 16 16)" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(-60 16 16)" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
    <symbol id="sp-journal" viewBox="0 0 32 32"><path d="M7 5h15a3 3 0 0 1 3 3v19H10a3 3 0 0 1-3-3zM7 24a3 3 0 0 1 3-3h15M12 10h8M12 14h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="sp-people" viewBox="0 0 32 32"><circle cx="12" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="22" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 26c1-5 4-8 8-8s7 3 8 8M19 19.5c.9-.4 1.9-.6 3-.6 3 0 5 2.4 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="sp-mail" viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 9l11 8 11-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
'''


def card(i, p):
    side = 'l' if i % 2 == 0 else 'r'
    doc = f"{p['journal']} ({p['year']})"
    tags = ''.join(f'<li><button type="button" data-lead="{p["title"]}" data-file="{p["file"]}">#{t}</button></li>' for t in p['tags'])
    return f'''
    <article class="spc spc--{side} rv" data-year="{p['year']}">
      <figure class="spc__pic"><img src="{p['img']}" alt="{p['alt']}" loading="lazy"></figure>
      <div class="spc__card">
        <span class="spc__yr" aria-label="Published {p['year']}"><b>{p['year'][:2]}</b><b>{p['year'][2:]}</b></span>
        <p class="spc__j"><svg><use href="#sp-journal"/></svg>{p['journal']}</p>
        <h2 class="spc__t"><button type="button" data-lead="{p['title']}" data-file="{p['file']}">{p['title']}</button></h2>
        <p class="spc__a"><svg><use href="#sp-people"/></svg>{p['authors']}</p>
        <i class="spc__rule" aria-hidden="true"></i>
        <ul class="spc__tags" aria-label="Keywords">{tags}</ul>
        <button class="spc__get" type="button" data-lead="{p['title']}" data-file="{p['file']}" aria-label="Request the full paper: {doc}"><svg><use href="#sp-mail"/></svg>Request Full Paper</button>
      </div>
    </article>'''


def build():
    idx = open('index.html', encoding='utf8').read()
    sprite, header, footer = parts(idx)
    header = mark_active(header, 'scientific-publications.html')
    sprite = sprite.replace('  </defs>\n</svg>', ICONS + '  </defs>\n</svg>')
    lead = re.search(r'<dialog class="lead".*?</dialog>', idx, re.S)[0]
    lead = (lead.replace('<svg class="ic"><use href="#i-down"/></svg></span>\n    <h3 class="lead__t" id="leadTitle">Download <span id="leadDoc">Product Catalogue</span></h3>',
                         '<svg class="ic"><use href="#sp-mail"/></svg></span>\n    <h3 class="lead__t" id="leadTitle">Request the Full Paper</h3>\n    <p class="lead__doc" id="leadDoc"></p>')
                .replace('Share a few details and our team will email it to you shortly.', 'Share a few details and we’ll email you the PDF of this paper.')
                .replace('Submit <svg', 'Email Me the Paper <svg')
                .replace('Submit', 'Email Me the Paper'))
    # email only: no direct download/open button on the thank-you screen
    lead = re.sub(r'\s*<a class="btn btn--solid btn--block" id="leadFile".*?</a>', '', lead, flags=re.S)
    assert 'Email Me the Paper' in lead and 'leadFile' not in lead and 'lead__doc' in lead
    cta = re.search(r'<section class="sec sec--tight" id="contact">.*?</section>', idx, re.S)[0].replace('id="contact"', 'id="help"')

    years = sorted({p['year'] for p in PAPERS}, reverse=True)
    journals = len({p['journal'] for p in PAPERS})
    chips = '<button type="button" class="is-on" aria-pressed="true" data-y="all">All <i>' + str(len(PAPERS)) + '</i></button>' + ''.join(
        f'<button type="button" aria-pressed="false" data-y="{y}">{y} <i>{sum(p["year"] == y for p in PAPERS)}</i></button>' for y in years)
    cards = ''.join(card(i, p) for i, p in enumerate(PAPERS))

    main = f'''<main id="main">

<!-- ============ BANNER ============ -->
<section class="sph" id="top" data-hero>
  <img class="sph__img" src="assets/img/rd-lab.jpg" alt="" aria-hidden="true">
  <span class="sph__shade" aria-hidden="true"></span>
  <div class="wrap sph__in">
    <div class="sph__copy">
      <nav class="sp-crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="scientific-publications.html">Knowledge Hub</a><span aria-hidden="true">/</span><span>Scientific Publications</span></nav>
      <p class="sph__kick up" style="--d:2"><span class="sph__ic" aria-hidden="true"><svg><use href="#sp-atom"/></svg></span>Knowledge Hub</p>
      <h1 class="sph__h up" style="--d:3">Scientific <span>Publications</span></h1>
      <ul class="sph__stats up" style="--d:4">
        <li><b>{len(PAPERS)}</b><span>Publications</span></li>
        <li><b>{journals}</b><span>Journals</span></li>
        <li><b>{years[-1]}–{years[0]}</b><span>Years</span></li>
      </ul>
      <div class="sph__ctas up" style="--d:5">
        <a class="btn btn--leaf" href="#publications">Browse Publications <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
        <a class="btn btn--glass" href="#help">Talk to Our Experts <svg class="ic ic--sm"><use href="#i-chat"/></svg></a>
      </div>
      <p class="sph__more up" style="--d:6">More from the Knowledge Hub: <a href="blog.html">Blog</a><a href="posters.html">Posters</a></p>
    </div>
    <aside class="sph__panel up" style="--d:4" aria-label="Journals">
      <p class="sph__ph"><svg><use href="#sp-journal"/></svg>Published in</p>
      <ul class="sph__j">{''.join(f'<li>{j}</li>' for j in dict.fromkeys(p['journal'] for p in PAPERS))}</ul>
    </aside>
  </div>
  <svg class="sph__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C180 30 360 30 540 62s360 50 540 18S1320 20 1440 44V120H0z"/></svg>
</section>

<!-- ============ PUBLICATIONS ============ -->
<section class="spl" id="publications">
  <div class="wrap">
    <div class="spf rv" role="group" aria-label="Filter by year">{chips}</div>
    <div class="spl__list" id="spList">{cards}
    </div>
  </div>
</section>

<!-- ============ HELP CTA (same as the home page) ============ -->
{cta}

</main>
'''
    head = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Scientific Publications — Knowledge Hub — Nutranovel Additives</title>
  <meta name="description" content="Peer-reviewed research papers by the Nutranovel Additives research and development team.">
  <meta name="theme-color" content="#0B3A33">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="preload" as="image" href="assets/img/rd-lab.jpg">
  <link rel="stylesheet" href="assets/css/style.css?v=61">
  <link rel="stylesheet" href="assets/css/pubs.css?v=4">
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="sp-page">

'''
    tail = f'''

<a class="totop" id="totop" href="#top" aria-label="Back to top"><svg class="totop__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="ic ic--sm totop__ic"><use href="#i-arrow"/></svg></a>
{lead}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/chrome.js?v=9" defer></script>
<script src="assets/js/pubs.js?v=4" defer></script>
</body>
</html>
'''
    page = head + sprite + '\n\n<a class="skip" href="#main">Skip to content</a>\n<div class="progress" id="progress" aria-hidden="true"></div>\n\n' + header + main + '\n' + footer + tail
    open('scientific-publications.html', 'w', encoding='utf8').write(page)
    print('built scientific-publications.html')


if __name__ == '__main__':
    build()
