"""Shared page chrome (icon sprite, header, mobile drawer, footer) copied from index.html.

    python3 setup/chrome.py sync distribution-network.html solutions.html

re-copies the home page header and footer into those pages, with in-page links pointed back at
index.html and the page's own menu item marked as current. Run it after editing the home header/footer.
"""
import re
import sys

ACTIVE = {  # page -> text of its top-menu item
    'distribution-network.html': 'Distribution Network',
    'solutions.html': 'Solutions',
    'prokool.html': 'Solutions',
    'lamissure.html': 'Solutions',
    'lamissure-plus.html': 'Solutions',
    'immunance.html': 'Solutions',
    'metasync.html': 'Solutions',
    'nutra1.html': 'Solutions',
    'nutra8.html': 'Solutions',
    'pathoblock.html': 'Solutions',
    'scientific-publications.html': 'Knowledge Hub',
    'blog.html': 'Knowledge Hub',
    'posters.html': 'Knowledge Hub',
    'about-us.html': 'About Us',
    'locations.html': 'About Us',
    'careers.html': 'About Us',
}


def _between(src, a, b, incl_b=True):
    i = src.index(a)
    j = src.index(b, i)
    return src[i:j + (len(b) if incl_b else 0)]


def relink(s):
    """In-page anchors (#species, #contact …) become index.html anchors; icon <use> refs are left alone."""
    s = s.replace('href="#top"', 'href="index.html"')
    return re.sub(r'(?<!<use )href="#([a-z][\w-]*)"', r'href="index.html#\1"', s)


def parts(index_html):
    sprite = _between(index_html, '<!-- ============ Icon sprite ============ -->', '  </defs>\n</svg>')
    header = relink(_between(index_html, '<!-- ============ HEADER', '<main id="main">', incl_b=False))
    footer = relink(_between(index_html, '<!-- ============ FOOTER', '</footer>'))
    return sprite, header, footer


def mark_active(header, page):
    label = ACTIVE[page]
    header = header.replace('<a class="nav__a is-on" href="index.html" data-spy="top" aria-current="page">Home</a>',
                            '<a class="nav__a" href="index.html">Home</a>')
    header = re.sub(r' data-spy="[a-z]+"', '', header)
    pat = re.compile(r'<a class="nav__a" (href="[^"]+"[^>]*)>' + re.escape(label))
    header, n = pat.subn(lambda m: f'<a class="nav__a is-on" aria-current="page" {m.group(1)}>{label}', header, count=1)
    if not n:  # menu label without a page of its own (e.g. Knowledge Hub)
        pat = re.compile(r'<a class="nav__a nav__a--label"([^>]*)>' + re.escape(label))
        header, n = pat.subn(lambda m: f'<a class="nav__a nav__a--label is-on"{m.group(1)}>{label}', header, count=1)
    assert n == 1, f'no menu item "{label}"'
    return header


def sync(page):
    idx = open('index.html', encoding='utf8').read()
    _, header, footer = parts(idx)
    header = mark_active(header, page)
    s = open(page, encoding='utf8').read()
    old_h = _between(s, '<!-- ============ HEADER', '<main id="main">', incl_b=False)
    old_f = _between(s, '<!-- ============ FOOTER', '</footer>')
    s = s.replace(old_h, header).replace(old_f, footer)
    open(page, 'w', encoding='utf8').write(s)
    print('synced', page)


if __name__ == '__main__' and sys.argv[1:2] == ['sync']:
    for p in sys.argv[2:]:
        sync(p)
