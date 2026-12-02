"""Minimal .docx -> HTML for the blog posts: keeps the text word-for-word, accepts tracked changes
(inserted text kept, deleted text dropped), turns bold one-line paragraphs into headings, Word lists into
<ul>/<ol>, bold/italic runs into <strong>/<em>, and extracts embedded images.

    python3 setup/docx2html.py file.docx            # prints the HTML
"""
import html
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'


def _numfmt(z):
    """numId -> {ilvl: 'bullet'|'decimal'|…}"""
    if 'word/numbering.xml' not in z.namelist():
        return {}
    root = ET.fromstring(z.read('word/numbering.xml'))
    absf = {}
    for an in root.iter(W + 'abstractNum'):
        aid = an.get(W + 'abstractNumId')
        absf[aid] = {lv.get(W + 'ilvl'): (lv.find(W + 'numFmt').get(W + 'val') if lv.find(W + 'numFmt') is not None else 'bullet') for lv in an.iter(W + 'lvl')}
    out = {}
    for n in root.iter(W + 'num'):
        out[n.get(W + 'numId')] = absf.get(n.find(W + 'abstractNumId').get(W + 'val'), {})
    return out


def _runs(p, rels, media):
    """[(text, bold, italic)] for a paragraph, skipping deleted text."""
    out = []

    def walk(el, in_del=False):
        for ch in el:
            tag = ch.tag
            if tag in (W + 'del', W + 'moveFrom'):
                continue
            if tag == W + 'r':
                rpr = ch.find(W + 'rPr')
                b = rpr is not None and rpr.find(W + 'b') is not None and rpr.find(W + 'b').get(W + 'val') not in ('0', 'false')
                i = rpr is not None and rpr.find(W + 'i') is not None and rpr.find(W + 'i').get(W + 'val') not in ('0', 'false')
                for t in ch:
                    if t.tag == W + 't':
                        out.append((t.text or '', b, i))
                    elif t.tag == W + 'tab':
                        out.append((' ', b, i))
                    elif t.tag in (W + 'br', W + 'cr'):
                        out.append(('\n', b, i))
                    elif t.tag == W + 'drawing':
                        for bl in t.iter(A + 'blip'):
                            rid = bl.get(R + 'embed')
                            if rid in rels:
                                media.append(rels[rid])
                                out.append((f'\x00IMG{len(media) - 1}\x00', False, False))
            elif tag in (W + 'ins', W + 'hyperlink', W + 'smartTag', W + 'moveTo', W + 'sdt', W + 'sdtContent', W + 'fldSimple'):
                walk(ch)
    walk(p)
    return out


def _fmt(runs):
    s = ''
    for t, b, i in runs:
        e = html.escape(t, quote=False).replace('\n', '<br>')
        if not t.strip():
            s += e
            continue
        if i:
            e = f'<em>{e}</em>'
        if b:
            e = f'<strong>{e}</strong>'
        s += e
    s = re.sub(r'</strong>(\s*)<strong>', r'\1', s).replace('</em><em>', '')
    return re.sub(r'\s+', ' ', s).strip()


def convert(path):
    z = zipfile.ZipFile(path)
    root = ET.fromstring(z.read('word/document.xml'))
    rels = {}
    if 'word/_rels/document.xml.rels' in z.namelist():
        for r in ET.fromstring(z.read('word/_rels/document.xml.rels')):
            if r.get('Type', '').endswith('/image'):
                rels[r.get('Id')] = 'word/' + r.get('Target').lstrip('/').replace('word/', '')
    nums = _numfmt(z)
    media = []
    blocks = []  # (kind, html, extra)
    for p in root.find(W + 'body').iter(W + 'p'):
        runs = _runs(p, rels, media)
        text = ''.join(t for t, _, _ in runs).strip()
        if not text:
            continue
        ppr = p.find(W + 'pPr')
        num = ppr.find(W + 'numPr') if ppr is not None else None
        sty = ppr.find(W + 'pStyle').get(W + 'val') if ppr is not None and ppr.find(W + 'pStyle') is not None else ''
        body = _fmt(runs)
        if '\x00IMG' in body:
            for k in re.findall(r'\x00IMG(\d+)\x00', body):
                blocks.append(('img', int(k), None))
            body = re.sub(r'\x00IMG\d+\x00', '', body).strip()
            if not body:
                continue
        letters = [t for t, _, _ in runs if t.strip()]
        all_bold = letters and all(b for t, b, _ in runs if t.strip())
        if num is not None:
            nid = num.find(W + 'numId').get(W + 'val') if num.find(W + 'numId') is not None else '0'
            lvl = num.find(W + 'ilvl').get(W + 'val') if num.find(W + 'ilvl') is not None else '0'
            if nid != '0':
                kind = 'ol' if nums.get(nid, {}).get(lvl, 'bullet') not in ('bullet', 'none') else 'ul'
                blocks.append(('li', body, (kind, int(lvl), nid)))
                continue
        short_title = len(text) < 75 and not text.endswith(('.', ':', ';', ','))
        if sty.startswith('Heading') or sty == 'Title' or (all_bold and len(text) < 140 and not text.endswith(('.', ':'))) or (all_bold and len(text) < 90) or short_title:
            lvl = 3 if re.match(r'^\d+\.\s', text) else 2
            blocks.append(('h', re.sub(r'</?strong>', '', body), lvl))
        else:
            blocks.append(('p', body, sty))
    return blocks, media, z


def to_html(blocks, img_src=lambda k: ''):
    out, i, count = [], 0, {}
    plain = lambda s: re.sub(r'<[^>]+>', '', s).strip()
    while i < len(blocks):
        kind, body, extra = blocks[i]
        if kind == 'li':
            tag, lvl, nid = extra
            items = []
            while i < len(blocks) and blocks[i][0] == 'li' and blocks[i][2][0] == tag:
                items.append(blocks[i][1])
                i += 1
            key = (nid, lvl)
            start = count.get(key, 0) + 1
            if tag == 'ol':
                count[key] = start - 1 + len(items)
            nxt = blocks[i][0] if i < len(blocks) else None
            if len(items) == 1 and len(plain(items[0])) < 90 and nxt == 'p':
                # a one-item list followed by a paragraph is a sub-heading in these documents
                t = re.sub(r'</?strong>', '', items[0]).strip()
                out.append(f'<h3>{str(start) + ". " if tag == "ol" else ""}{t}</h3>')
                continue
            st = f' start="{start}" style="--start:{start - 1}"' if tag == 'ol' and start > 1 else ''
            out.append(f'<{tag}{st}>' + ''.join(f'<li>{x}</li>' for x in items) + f'</{tag}>')
            continue
        if kind == 'h':
            out.append(f'<h{extra}>{body}</h{extra}>')
        elif kind == 'img':
            out.append(f'<figure><img src="{img_src(body)}" alt="" loading="lazy"></figure>')
        else:
            out.append(f'<p>{body}</p>')
        i += 1
    return '\n'.join(out)

if __name__ == '__main__':
    b, m, _ = convert(sys.argv[1])
    print(to_html(b, lambda k: m[k]))
