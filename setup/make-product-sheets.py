# Built the one-page product sheets emailed for products with no client brochure, from content/products.json as it was
# before products moved to Sanity (commit 53da032). The sheets are now uploaded as each product's brochure in Sanity.
# Run: python3 setup/make-product-sheets.py "$PWD"   (needs Google Chrome); upload the result in Sanity.
import json, re, subprocess, sys, os
R = sys.argv[1]  # repo root
OUT = '/tmp'  # temporary HTML pages
d = json.loads(subprocess.run(['git', '-C', R, 'show', '53da032:content/products.json'], capture_output=True, text=True, check=True).stdout)['products']
pub = f'file://{R}/public'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
for key in ['lamissure-plus', 'nutra1', 'nutra8', 'pathoblock']:
    p = d[key]; t = p['theme']; c = t['--pk']; dark = t['--hb2']
    img = pub + p['hero'][0].split('?')[0]
    ben = ''.join(f'<li><b>{b["title"]}</b>{re.sub("</?p>", "", b["html"])}</li>' for b in p['benefits'])
    row = lambda ic, h, v: f'<div class="row"><div class="ic">{ic}</div><div><h3>{h}</h3><div>{v}</div></div></div>'
    html = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@page {{ size: A4; margin: 0 }}
* {{ box-sizing: border-box }}
body {{ margin: 0; font-family: Poppins, "Helvetica Neue", Arial, sans-serif; color: #1d2b2a; -webkit-print-color-adjust: exact; print-color-adjust: exact }}
.pg {{ width: 210mm; height: 297mm; position: relative; overflow: hidden; padding: 16mm 16mm 0 }}
.arc {{ position: absolute; left: -40mm; top: -60mm; width: 150mm; height: 100mm; border-radius: 50%; background: {c}22 }}
.logo {{ position: absolute; right: 14mm; top: 12mm; height: 15mm }}
h1 {{ font-size: 44pt; margin: 15mm 0 0; color: {c}; font-weight: 600; letter-spacing: -.5pt }}
.sub {{ font-size: 15pt; color: {dark}; margin: 1mm 0 5mm; font-weight: 600 }}
.main {{ display: flex; gap: 6mm }}
.txt {{ flex: 1 }}
.pic {{ width: 62mm; display: flex; align-items: flex-start; justify-content: center; padding-top: 10mm }}
.pic img {{ max-width: 62mm; max-height: 95mm; object-fit: contain }}
.row {{ display: flex; gap: 4mm; padding: 3mm 0; border-bottom: 1px solid {c}55; font-size: 10.5pt; line-height: 1.5 }}
.row:last-child {{ border: 0 }}
.ic {{ width: 9mm; height: 9mm; border-radius: 2.5mm; background: {c}; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 10pt; flex: none }}
h3 {{ margin: 0 0 1mm; color: {c}; font-size: 11pt; text-transform: uppercase; letter-spacing: .5pt }}
ul {{ margin: 0; padding: 0; list-style: none }}
li {{ margin: 0 0 1.6mm; font-size: 9.5pt; line-height: 1.4 }}
li b {{ display: block; color: {dark} }}
.foot {{ position: absolute; left: 0; right: 0; bottom: 0; background: {dark}; color: #fff; padding: 6mm 16mm; display: flex; justify-content: space-between; font-size: 10pt }}
.foot b {{ color: {t['--acc']} }}
</style></head><body><div class="pg"><div class="arc"></div>
<img class="logo" src="{pub}/assets/img/logo-full.png">
<h1>{p['name']}</h1><div class="sub">{p['headline']}</div>
<div class="main"><div class="txt">
{row('1', 'Composition', p['composition'])}
{row('2', 'Indication', p['indication'])}
{row('3', 'Description', p.get('moa') or p['lead'])}
{row('4', 'Key Benefits', '<ul>' + ben + '</ul>')}
</div><div class="pic"><img src="{img}"></div></div>
<div class="foot"><div><b>For:</b> {p['speciesText']} &nbsp;·&nbsp; <b>Packaging:</b> {p['packaging']}</div><div>sales@nutranovel.com &nbsp;·&nbsp; www.nutranovel.com</div></div>
</div></body></html>'''
    h = f'{OUT}/{key}.html'; open(h, 'w').write(html)
    pdf = f'{R}/public/assets/docs/brochures/{key}-brochure.pdf'
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer', f'--print-to-pdf={pdf}', 'file://' + h], check=True, capture_output=True)
    print(key, os.path.getsize(pdf))
