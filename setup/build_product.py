"""Builds every product page under Solutions (prokool.html, lamissure.html, …) from one template.

    python3 setup/build_product.py            # all products
    python3 setup/build_product.py metasync   # just one

Copy comes word-for-word from "Technical Information _ Nutranovel (Refined).pdf".
Photos are Unsplash (free licence); pack cut-outs come from the approved product images.
"""
import random
import re
import sys

sys.path.insert(0, 'setup')
from chrome import parts, mark_active  # noqa: E402

SP_ART = {'Poultry': 'hen', 'Swine': 'pig', 'Cattle': 'cow', 'Shrimp': 'shrimp', 'Fish': 'fish-right', 'Dogs': 'dog'}
PI = 'assets/img/pp/'   # per-product photos
PC = 'assets/img/products/'

PRODUCTS = {
'prokool': dict(
    file='prokool.html', name='ProKooL®', h1='ProKooL<sup>®</sup>', icon='pk-drop', ben_layout='hub',
    headline='Phytogenic Anti-Stress &amp; Oxygenation Support for Poultry and Livestock',
    lead='A cost-effective formulation combining phytogenic extracts and water-soluble prebiotics to support poultry and livestock during environmental and oxidative stress.',
    overview='<p>ProKooL® is a highly water-soluble phytogenic formulation developed to support oxygen transport, cardiovascular function and circulatory efficiency in poultry and livestock. Its specialised composition maintains formulation stability across fluctuating and elevated temperatures, making it suitable for use in challenging environmental conditions.</p>',
    benefits=[
        ('Stress Management', '<p>Supports the management of environmental and physiological stress associated with heat and cold exposure, vaccination, transportation and handling in poultry and livestock.</p>', 'assets/img/prokool/benefit-stress.jpg', 'Cattle being transported on a livestock truck', 'Heat · Cold · Vaccination · Transport'),
        ('OXYUP – Oxygenation Support', '<p>Supports blood oxygenation and the maintenance of optimal oxygen saturation (SpO₂) levels.</p>', 'assets/img/prokool/benefit-oxy.jpg', 'Oxygen bubbles rising through clear water', 'SpO₂'),
        ('Vasoflex &amp; Cardiotonic Activity', '<p>Supports cardiovascular function and respiratory–circulatory coordination. Formulated to help address challenges associated with chick ascites syndrome and sudden death syndrome (SDS), while improves survivability during the early and finisher stages.</p>', 'assets/img/prokool/benefit-vaso.jpg', 'Stethoscope on a light blue background', 'Cardiotonic'),
        ('High Water Solubility &amp; Thermal Stability', '<p>Features a highly water-soluble formulation designed to maintain stability under fluctuating and elevated temperature conditions.</p>', 'assets/img/prokool/benefit-sol.jpg', 'Hens drinking from a water basin', 'Thermal Stability'),
    ],
    species_text='Poultry, Swine and Cattle', species=['Poultry', 'Swine', 'Cattle'],
    category='Phytogenic anti-stress formulation',
    functional='Oxygenation support, cardiovascular function, circulatory efficiency and environmental stress management.',
    packaging='1 L', hero=[PC + 'prokool-cutout.png'],
    chips=[('pk-drop', 'OXYUP'), ('pk-func', 'Vasoflex'), ('pk-pack', '1 L')],
    ov=('assets/img/prokool/broilers.jpg', 'Flock of broiler chickens'), ovs=('assets/img/prokool/chicks.jpg', 'Young chicks huddled together'),
    ft=('assets/img/prokool/water-drop.jpg', 'A water drop rippling across a clear blue surface'), tags=('Highly water-soluble', 'Formulation stability'),
    desc='ProKooL®: phytogenic anti-stress and oxygenation support for poultry and livestock.'),

'lamissure': dict(
    file='lamissure.html', name='Lamissure®', h1='Lamissure<sup>®</sup>', icon='pk-gut',
    headline='Phytogenic Gut Health &amp; Intestinal Barrier Support',
    lead='A targeted phytogenic gut-health solution designed to support intestinal barrier protection, gut integrity and microbial balance.',
    overview='<p>Lamissure® combines specialised phytogenic actives to support intestinal mucosal defence, tight junction integrity and a balanced gut microbial environment. Its dual-action approach targets protective mechanisms in both the small and large intestines, helping maintain intestinal integrity, support epithelial health and promote efficient nutrient utilisation.</p>',
    benefits=[
        ('VirtuSeal™ – Intestinal Barrier Protection', '<p>Supports Sialylated mucin-mediated defence and tight junction integrity, contributing to the maintenance of a functional intestinal barrier.</p>', PI + 'lamissure-b1.jpg', 'Laboratory microscope', 'VirtuSeal™'),
        ('Pseudo-Probiotic Effect™ – Microbial Balance', '<p>Supports beneficial microbial coverage within the intestinal mucin layer and helps maintain a balanced gut microflora.</p>', PI + 'lamissure-b2.jpg', 'Microbial cultures in a petri dish', 'Pseudo-Probiotic Effect™'),
        ('Feed Nutrient-Sparing Effect', '<p>Helps preserve nutrient availability by supporting intestinal barrier function and efficient nutrient utilisation. Also supports gut digesta viscosity and optimal luminal passage of feed.</p>', PI + 'lamissure-b3.jpg', 'Cattle eating feed', 'Nutrient Utilisation'),
        ('Sustained Cellular Repair', '<p>Supports intestinal epithelial renewal and the maintenance of healthy villus architecture, contributing to intestinal integrity and nutrient absorption.</p>', PI + 'lamissure-b4.jpg', 'Microscope objective lenses', 'Epithelial Renewal'),
    ],
    species_text='Poultry, Swine and Cattle', species=['Poultry', 'Swine', 'Cattle'],
    category='Phytogenic gut-health formulation',
    functional='Intestinal barrier integrity, mucosal defence and microbial balance',
    packaging='25 Kg', hero=[PC + 'lamissure-sack-cutout.png'],
    chips=[('pk-gut', 'VirtuSeal™'), ('pk-shield', 'Pseudo-Probiotic Effect™'), ('pk-pack', '25 Kg')],
    ov=(PI + 'lamissure-ov.jpg', 'Hens foraging together'), ovs=(PI + 'lamissure-ovs.jpg', 'Two pigs looking over a pen wall'),
    ft=(PI + 'lamissure-ft.jpg', 'Hens gathered around a feeder'), tags=('Intestinal barrier integrity', 'Microbial balance'),
    desc='Lamissure®: phytogenic gut health and intestinal barrier support for poultry, swine and cattle.'),

'lamissureplus': dict(
    file='lamissure-plus.html', name='Lamissure® Plus', h1='Lamissure<sup>®</sup> Plus', icon='pk-shield', long=True,
    headline='Phytogenic Gut Barrier Protection &amp; Immune Resilience',
    lead='An advanced phytogenic gut-health formulation designed to support intestinal integrity, microbial balance and immune resilience against pathogenic Escherichia coli challenges in poultry and swine.',
    overview='<p>Lamissure® Plus combines targeted phytogenic bioactives and antibacterial polyphenols to support intestinal barrier function, modulate gut microbiota and strengthen mucosal immune responses. Its formulation is designed to improve resilience against avian pathogenic E. coli (APEC) in poultry and pathogenic E. coli challenges in swine.</p><p>By supporting intestinal defence mechanisms and microbial balance, Lamissure® Plus promotes gut health, growth performance and survivability under challenging conditions.</p>',
    benefits=[
        ('Pathogenic Microflora &amp; APEC Defence', '<p>Supports intestinal resilience against APEC challenges in poultry and helps address intestinal invasion by pathogenic microflora in swine &amp; poultry.</p>', PI + 'lamissureplus-b1.jpg', 'Bacterial colonies growing in a petri dish', 'APEC Defence'),
        ('STAT3 &amp; M2 Macrophage Modulation', '<p>Modulates inflammatory signalling pathways, including STAT3, and supports the regulation of iNOS and COX-2 expression. Its immunomodulatory activity also supports macrophage polarisation towards the M2 phenotype.</p>', PI + 'lamissureplus-b2.jpg', 'Scientist working at a laboratory microscope', 'STAT3 · M2'),
        ('Gut Barrier &amp; Mucosal Immunity', '<p>Supports tight junction integrity, enhances mucin production and helps maintain balanced gut microbiota. Product evaluations also indicate a reduction in faecal <i>E. coli</i> levels under challenge conditions.</p>', PI + 'lamissureplus-b3.jpg', 'A healthy piglet standing in straw', 'Mucin · Tight Junctions'),
        ('Performance &amp; Survivability', '<p>Supports growth performance, production efficiency and survivability when animals are exposed to pathogenic challenges.</p>', PI + 'lamissureplus-b4.jpg', 'A healthy flock of chickens', 'Growth Performance'),
    ],
    species_text='Poultry and Swine', species=['Poultry', 'Swine'],
    category='Phytogenic gut-health and immune-support formulation',
    functional='Intestinal barrier integrity, mucosal defence and microbial balance',
    packaging='1 L', hero=[PC + 'lamissure-plus-bottle-cutout.png'],
    chips=[('pk-shield', 'APEC &amp; E. coli Defence'), ('pk-gut', 'STAT3 &amp; M2'), ('pk-pack', '1 L')],
    ov=(PI + 'lamissureplus-ov.jpg', 'A flock of hens in a farmyard'), ovs=(PI + 'lamissureplus-ovs.jpg', 'Piglets on a farm'),
    ft=(PI + 'lamissureplus-ft.jpg', 'Laboratory sample tubes in a rack'), tags=('Mucosal defence', 'Microbial balance'),
    desc='Lamissure® Plus: phytogenic gut barrier protection and immune resilience for poultry and swine.'),

'immunance': dict(
    file='immunance.html', name='Immunance™', h1='Immunance<sup>™</sup>', icon='pk-shield',
    headline='Phytogenic Immune Modulation &amp; Antioxidant Support',
    lead='A phytogenic immune-support formulation combining stabilised, naturally derived ascorbates and specialised plant extracts to support immune function and antioxidant protection.',
    overview='<p>Immunance™ delivers stable polyphenolic compounds to the gastrointestinal tract while helping minimise active ingredient losses during feed manufacturing. Its species-specific formulation is designed to modulate macrophage activity and support balanced immune responses. Through its immunomodulatory and antioxidant properties, Immunance™</p><ul><li>Helps regulate inflammatory responses</li><li>Supports tissue protection</li><li>Contributes to antiviral immune defence.</li></ul>',
    benefits=[
        ('M1/M2 Macrophage Modulation', '<p>Modulates macrophage activity through species-specific phytogenic extracts, supporting M2-associated immune responses in avian species.</p>', PI + 'immunance-b1.jpg', 'Laboratory microscope', 'M1/M2'),
        ('Enhanced Antibody Titres', '<p>Product evaluations have shown up to a two-fold improvement in antibody titres, indicating its potential to support humoral immune responses.</p>', PI + 'immunance-b2.jpg', 'Sample tubes in a laboratory rack', 'Antibody Titres'),
        ('Antiviral Immune Support', '<p>Supports antiviral immune responses and helps animals manage virus-associated challenges through immune modulation.</p>', PI + 'immunance-b3.jpg', 'Gloved hands preparing a syringe', 'Antiviral'),
        ('Anti-Inflammatory &amp; Antioxidant Support', '<p>Combines antioxidant activity with IL-10 modulation to help regulate inflammatory responses and support cellular and tissue protection.</p>', PI + 'immunance-b4.jpg', 'Fresh rosemary sprigs', 'IL-10 · Antioxidant'),
    ],
    species_text='Poultry, Swine and Cattle', species=['Poultry', 'Swine', 'Cattle'],
    category='Phytogenic immune-support formulation',
    functional='Macrophage modulation, antioxidant protection and immune regulation',
    packaging='1 L and 25 Kg', hero=[PC + 'immunance-bottle-cutout.png', PC + 'immunance-sack-cutout.png'],
    chips=[('pk-shield', 'M1/M2'), ('pk-func', 'IL-10'), ('pk-pack', '1 L and 25 Kg')],
    ov=(PI + 'immunance-ov.jpg', 'A farmer bottle-feeding a calf'), ovs=(PI + 'immunance-ovs.jpg', 'Chickens in a barn'),
    ft=(PI + 'immunance-ft.jpg', 'Fresh rosemary growing'), tags=('Antioxidant protection', 'Immune regulation'),
    desc='Immunance™: phytogenic immune modulation and antioxidant support for poultry, swine and cattle.'),

'metasync': dict(
    file='metasync.html', name='METASYNC™', h1='METASYNC<sup>™</sup>', icon='pk-wave',
    headline='Phytogenic Metabolic &amp; Growth Support for Aquaculture',
    lead='A natural phytogenic formulation containing purified polyphenols and saponin-derived compounds, designed to support growth, metabolic efficiency and adaptation to environmental stress in aquaculture.',
    overview='<p>METASYNC™ combines natural phytogenic actives with specialised stabilisation technology designed to maintain product stability at elevated temperatures without compromising bioavailability. Its formulation supports metabolic efficiency, immune function and physiological adaptation to changing water temperatures, making it suitable for aquaculture applications.</p>',
    benefits=[
        ('Natural Growth Promotion', '<p>Supports anabolic processes, efficient amino acid utilisation and growth performance, contributing to improved biomass development.</p>', PI + 'metasync-b1.jpg', 'A large harvest of shrimp', 'Biomass'),
        ('Hepatopancreatic Support', '<p>Supports hepatopancreatic function, metabolic balance and nutrient assimilation, contributing to efficient nutrient utilisation and biomass development.</p>', PI + 'metasync-b2.jpg', 'A shrimp in a clear dish', 'Hepatopancreas'),
        ('Immune Enhancement', '<p>Supports immunomodulation, humoral immune responses and physiological resilience under stress. Also supports survivability under shrimp EHP (Enterocytozoon hepatopenaei) challenge conditions.</p>', PI + 'metasync-b3.jpg', 'A shrimp held up against the sky', 'EHP'),
        ('Hemocyanin Support', '<p>Supports oxygen transport and cellular respiration through the maintenance of oxyhaemocyanin levels.</p>', PI + 'metasync-b4.jpg', 'Oxygen bubbles rising through clear water', 'Oxyhaemocyanin'),
    ],
    species_text='Fish', species=['Fish'],
    category='Phytogenic metabolic and growth-support formulation',
    functional='Growth, metabolism, immune function and oxygen transport',
    packaging='25 Kg', hero=[PC + 'metasync-sack-cutout.png'],
    chips=[('pk-wave', 'Hemocyanin Support'), ('pk-func', 'Hepatopancreatic Support'), ('pk-pack', '25 Kg')],
    ov=(PI + 'metasync-ov.jpg', 'Farmed shrimp held in a clear bowl'), ovs=(PI + 'metasync-ovs.jpg', 'Freshly harvested shrimp'),
    ft=(PI + 'metasync-ft.jpg', 'Shrimp in a clear sphere held against a blue sky'), tags=('Oxygen transport', 'Growth'),
    desc='METASYNC™: phytogenic metabolic and growth support for aquaculture.'),

'nutra1': dict(
    file='nutra1.html', name='Nutra1', h1='Nutra1', icon='pk-flask',
    headline='Phospholipid-Based Nutritional Support for Lipid Metabolism &amp; Liver Health',
    lead='A specialised blend of water-soluble phospholipids, phosphatidylcholine, natural antioxidants and phytogenic extracts designed to support lipid metabolism, nutrient utilisation and liver health.',
    overview='<p>Nutra1 combines phospholipids and phosphatidylcholine in an optimised ratio with natural antioxidants and Allium extracts. Its formulation protects active ingredients against oxidation, supports choline bioavailability and promotes efficient nutrient metabolism. It also supports hepatic fatty acid mobilisation, contributing to balanced lipid metabolism and liver function.</p>',
    benefits=[
        ('Antioxidant Protection', '<p>Helps protect active ingredients and co-nutrients against oxidative degradation while supporting oil stability in premixes and feed formulations.</p>', PI + 'nutra1-b1.jpg', 'Garlic bulbs, a source of Allium extracts', 'Allium Extracts'),
        ('Enhanced Bioavailability', '<p>Combines rapidly available choline analogues with phosphatidylcholine to support immediate availability and sustained nutrient delivery.</p>', PI + 'nutra1-b2.jpg', 'Golden oil droplets', 'Choline'),
        ('Enhanced Intestinal Absorption', '<p>Its specialised formulation supports intestinal uptake through passive and active transport mechanisms. Its low anionic surface charge is designed to facilitate passage through intestinal mucin and epithelial barriers.</p>', PI + 'nutra1-b3.jpg', 'Laboratory microscope', 'Intestinal Uptake'),
        ('Natural Choline &amp; Liver Support', '<p>Supports methylation pathways, phosphatidylcholine synthesis and hepatic fatty acid mobilisation, contributing to efficient lipid metabolism and liver function.</p>', PI + 'nutra1-b4.jpg', 'Dairy cow in a field at sunset', 'Liver Function'),
    ],
    species_text='Poultry, Swine and Cattle', species=['Poultry', 'Swine', 'Cattle'],
    category='Phospholipid-based nutritional and liver-support formulation',
    functional='Choline bioavailability, lipid metabolism and hepatic support',
    packaging='1 L', hero=[PC + 'nutra1-bottle-cutout.png'],
    chips=[('pk-flask', 'Phosphatidylcholine'), ('pk-func', 'Lipid Metabolism'), ('pk-pack', '1 L')],
    ov=(PI + 'nutra1-ov.jpg', 'Dairy cows grazing on a green hillside'), ovs=(PI + 'nutra1-ovs.jpg', 'Chickens in a farmyard'),
    ft=(PI + 'nutra1-ft.jpg', 'A drop of golden oil'), tags=('Choline bioavailability', 'Lipid metabolism'),
    desc='Nutra1: phospholipid-based nutritional support for lipid metabolism and liver health.'),

'nutra8': dict(
    file='nutra8.html', name='Nutra8', h1='Nutra8', icon='pk-flask',
    headline='Phospholipid-Based Nutritional Support for Lipid Metabolism &amp; Liver Health',
    lead='A specialised blend of water-soluble phospholipids, phosphatidylcholine, natural antioxidants and phytogenic extracts designed to support lipid metabolism, nutrient utilisation and liver health.',
    overview='<p>Nutra8 combines phospholipids and phosphatidylcholine in an optimised ratio with natural antioxidants and Allium extracts. Its formulation is designed to protect active ingredients against oxidation, support choline bioavailability and promote efficient nutrient metabolism. It also supports hepatic fatty acid mobilisation, contributing to balanced lipid metabolism and liver function.</p>',
    benefits=[
        ('Antioxidant Protection', '<p>Helps protect active ingredients and co-nutrients against oxidative degradation while supporting oil stability in premixes and feed formulations.</p>', PI + 'nutra8-b1.jpg', 'Garlic cloves on a bamboo tray', 'Allium Extracts'),
        ('Enhanced Bioavailability', '<p>Combines rapidly available choline analogues with phosphatidylcholine to support immediate availability and sustained nutrient delivery.</p>', PI + 'nutra8-b2.jpg', 'Oil bubbles on an orange background', 'Choline'),
        ('Enhanced Intestinal Absorption', '<p>Its specialised formulation supports intestinal uptake through passive and active transport mechanisms. Its low anionic surface charge is designed to facilitate passage through intestinal mucin and epithelial barriers.</p>', PI + 'nutra8-b3.jpg', 'Sample tubes in a laboratory rack', 'Intestinal Uptake'),
        ('Natural Choline &amp; Liver Support', '<p>Supports methylation pathways, phosphatidylcholine synthesis and hepatic fatty acid mobilisation, contributing to efficient lipid metabolism and liver function.</p>', PI + 'nutra8-b4.jpg', 'A cow eating feed', 'Liver Function'),
    ],
    species_text='Poultry, Swine and Cattle', species=['Poultry', 'Swine', 'Cattle'],
    category='Phospholipid-based nutritional and liver-support formulation',
    functional='Choline bioavailability, lipid metabolism and hepatic support',
    packaging='25 Kg', hero=[PC + 'nutra8-sack-cutout.png'],
    chips=[('pk-flask', 'Phosphatidylcholine'), ('pk-func', 'Lipid Metabolism'), ('pk-pack', '25 Kg')],
    ov=(PI + 'nutra8-ov.jpg', 'A group of dairy cows'), ovs=(PI + 'nutra8-ovs.jpg', 'A piglet held in a farmer’s hands'),
    ft=(PI + 'nutra8-ft.jpg', 'Golden oil bubbles'), tags=('Choline bioavailability', 'Hepatic support'),
    desc='Nutra8: phospholipid-based nutritional support for lipid metabolism and liver health.'),

'pathoblock': dict(
    file='pathoblock.html', name='PathOBlock™', h1='PathOBlock<sup>™</sup>', icon='pk-cross',
    headline='Phytogenic Wound-Care Spray for Dogs',
    lead='A specialised blend of phytogenic extracts, polyphenols, natural antioxidants, minerals and other natural ingredients formulated to provide protective wound coverage and support tissue repair in dogs.',
    overview='<p>PathoBlock™ is a phytogenic wound-care spray designed to provide protective coverage and support the natural wound-healing process. Upon application, it forms an adherent, gel-like layer over the wound surface. This layer helps retain phytogenic actives at the application site, providing prolonged local coverage and supporting the natural processes involved in tissue repair.</p>',
    benefits=[
        ('Protective Barrier Formation', '<p>Forms a thin, adherent, gel-like layer over the wound surface, helping protect the affected area and maintain local coverage.</p>', PI + 'pathoblock-b1.jpg', 'Close-up of a dog’s paw', 'Gel-like Layer'),
        ('Sustained Wound Protection &amp; Healing Support', '<p>Helps retain phytogenic actives at the application site, providing prolonged coverage while supporting the natural tissue-repair process.</p>', PI + 'pathoblock-b2.jpg', 'Veterinarians caring for a dog', 'Tissue Repair'),
        ('Broad Wound-Care Applications', '<p>Designed to manage acute and chronic wounds, including cuts, abrasions, lacerations, puncture wounds, infected wounds, maggot-infested wounds, and surgical and postoperative wounds in dogs.</p>', PI + 'pathoblock-b3.jpg', 'A dog running happily along the shore', 'Acute &amp; Chronic Wounds'),
        ('Convenient Application', '<p>Clean the affected area before application. Spray evenly over the wound from a distance of 5–10 cm.</p><ul><li>Acute wounds: Apply twice daily.</li><li>Chronic wounds: Apply thrice daily.</li></ul><p>Alternatively, use as directed by a veterinarian.</p>', PI + 'pathoblock-b4.jpg', 'A gloved hand holding a spray bottle', '5–10 cm'),
    ],
    species_text='Dogs', species=['Dogs'],
    category='Phytogenic topical wound-care formulation',
    functional='Wound coverage, local protection and tissue-repair support',
    packaging='500 mL', hero=[PC + 'pathoblock-spray-cutout.png'],
    chips=[('pk-cross', 'Wound Care'), ('pk-shield', 'Gel-like Layer'), ('pk-pack', '500 mL')],
    ov=(PI + 'pathoblock-ov.jpg', 'A happy golden retriever sitting on grass'), ovs=(PI + 'pathoblock-ovs.jpg', 'A veterinarian with a dog'),
    ft=(PI + 'pathoblock-ft.jpg', 'A spray bottle on a table'), tags=('Wound coverage', 'Tissue-repair support'),
    desc='PathOBlock™: phytogenic wound-care spray for dogs.'),
}

# Banner copy + Technical Specification, word-for-word from
# "Technical Specification of Products-23.11.26.docx" (italics follow the document).
SPEC = {
'prokool': dict(
    headline='The Preventive Anti-Stress Solution',
    lead='A novel, cost-effective formulation of phytogenic extracts and water-soluble prebiotics designed to support Poultry and Livestock during environmental and oxidative stress.',
    composition='<i>Mangifera indica, Cymbopogon citrus, Citrullus lanatus, Allium sativum, Allium cepa, Rosmarinus officinalis</i>',
    indication='To prevent production associated stress and improve feed consumption',
    moa='The synergistic blend of botanical phytochemicals provides antioxidant support, helping mitigate oxidative stress and maintain cardiovascular and circulatory function under challenging environmental conditions'),
'lamissure': dict(
    headline='The Gut Health Solution',
    lead='A targeted phytogenic gut-health solution designed to support intestinal barrier protection, gut integrity and microbial balance.',
    composition='<i>Piper longum, Mangifera indica, Thymus vulgaris, Ocimum sanctum, Trachyspermum ammi, Allium cepa, Curcuma longa</i>',
    indication='Enhance gut health, improve nutrient absorption and maintain integrity in poultry and livestock',
    moa='The synergistic blend of botanical phytochemicals provides antioxidant and antimicrobial support, helping maintain a balanced intestinal microbial environment and support mucosal defense'),
'lamissureplus': dict(
    headline='The Natural Gut Defense',
    lead='An advanced phytogenic gut-health formulation designed to support intestinal integrity, microbial balance and immune resilience against pathogenic challenges in poultry and swine.',
    composition='Rosemary extract, Chicory extract, Grape skin powder',
    indication='Used for the prevention and control of pathogenic microflora',
    moa='It helps control pathogenic microflora infection by disrupting bacterial cell membranes, inhibiting adhesion and colonization in intestine.'),
'immunance': dict(
    headline='Phytogenic Immunomodulant Solution',
    lead='A phytogenic immune-support formulation combining stabilized, naturally derived ascorbates and specialized plant extracts to support immune function and antioxidant protection.',
    composition='<i>Rosmarinus officinalis</i>, <i>Capsicum annuum</i>, <i>Trigonella foenum-graecum</i>, Citrus extract',
    indication='A phytogenic-origin immunity enhancer used to strengthen and enhance the immune system.',
    moa='By supporting M2-associated immune activity and IL-10-mediated inflammatory regulation, Immunance™ helps maintain immune homeostasis and supports humoral and antiviral defence.'),
'metasync': dict(
    headline='Growth Promoter and Immunomodulator',
    lead='A natural phytogenic formulation containing purified polyphenols and saponin-derived compounds, designed to support growth, metabolic efficiency and adaptation to environmental stress in aquaculture.',
    composition='<i>Curcuma longa, Allium sativum, Arthrospira platensis, Piper nigrum</i>',
    indication='Phytogenic metabolic and growth support for aquaculture',
    moa='The synergistic phytogenic polyphenols and saponin-derived compounds support metabolic efficiency, hepatopancreatic function and nutrient assimilation, contributing to efficient protein utilization and growth.'),
'nutra1': dict(
    headline='Phytogenic Choline Replacer',
    lead='A specialised blend of water-soluble phospholipids, phosphatidylcholine, natural antioxidants and phytogenic extracts designed to support lipid metabolism, nutrient utilisation and liver health.',
    composition='<i>Allium cepa, Andrographis paniculata,</i> de-oiled Lecithin',
    indication='Synthetic choline replacer for Poultry and Livestock',
    moa='The synergistic blend of phospholipids, phosphatidylcholine and natural antioxidants supports choline bioavailability, protects against oxidative degradation and facilitates efficient nutrient utilisation.'),
'nutra8': dict(
    headline='Phytogenic Choline Replacer',
    lead='A specialised blend of water-soluble phospholipids, phosphatidylcholine, natural antioxidants and phytogenic extracts designed to support lipid metabolism, nutrient utilisation and liver health.',
    composition='<i>Allium cepa, Andrographis paniculata,</i> de-oiled Lecithin',
    indication='Phospholipid-based nutritional support for lipid metabolism &amp; liver health',
    moa='Nutra8 combines phospholipids and phosphatidylcholine to support choline availability, facilitate intestinal nutrient uptake and maintain the stability of essential lipid components against oxidative degradation.'),
'pathoblock': dict(
    headline='Wound Healing Spray',
    lead='A specialised blend of phytogenic extracts, polyphenols, natural antioxidants, minerals and other natural ingredients formulated to provide protective wound coverage and support tissue repair in dogs.',
    composition='Virgin Coconut oil, Ben oil, Camphor oil, Eucalyptus oil, Neem oil, Rosemary oil',
    indication='Provide protective coverage and support the natural wound-healing process',
    moa='It forms an adherent, gel-like protective layer over the wound surface, providing local coverage and helping retain phytogenic actives at the application site.'),
}
for _s, _v in SPEC.items():
    PRODUCTS[_s].update(_v)

# infographic shown on each Key Benefit card (in the same order as the benefits)
BEN_IC = {
    'prokool': ('bi-thermo', 'bi-o2', 'bi-heart', 'bi-droptemp'),
    'lamissure': ('bi-barrier', 'bi-microbes', 'bi-grain', 'bi-cells'),
    'lamissureplus': ('bi-bacshield', 'bi-macro', 'bi-gut', 'bi-growth'),
    'immunance': ('bi-macro', 'bi-antibody', 'bi-virus', 'bi-leaf'),
    'metasync': ('bi-growth', 'bi-liver', 'bi-immune', 'bi-o2'),
    'nutra1': ('bi-oil', 'bi-molecule', 'bi-absorb', 'bi-liver'),
    'nutra8': ('bi-oil', 'bi-molecule', 'bi-absorb', 'bi-liver'),
    'pathoblock': ('bi-gel', 'bi-bandage', 'bi-paw', 'bi-spray'),
}

ICONS = '''    <symbol id="pk-drop" viewBox="0 0 32 32"><path d="M16 3.5c5.6 7 9 12.2 9 16.6a9 9 0 0 1-18 0c0-4.4 3.4-9.6 9-16.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.5 20.5a4.5 4.5 0 0 0 4.5 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="pk-cat" viewBox="0 0 32 32"><path d="M16 4c6 4 9 9 9 14a9 9 0 0 1-18 0c0-5 3-10 9-14zM16 27V14M16 19l-4-3M16 22l4-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-func" viewBox="0 0 32 32"><path d="M3 17h6l3-7 4 13 4-10 2 4h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-pack" viewBox="0 0 32 32"><path d="M12.5 4h7v4h-7zM11 8h10l2 4v14a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V12zM9 15h14M9 22h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="pk-species" viewBox="0 0 32 32"><circle cx="11" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="22" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 26c1-5 4-8 7-8s6 3 7 8M17 25c.8-3.6 2.8-6 5-6s4.2 2.4 5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="pk-shield" viewBox="0 0 32 32"><path d="M16 3.5l10 3.6v7.5c0 7-4.6 11.6-10 13.9C10.6 26.2 6 21.6 6 14.6V7.1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.5 15.5l3.2 3.2 6-6.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-gut" viewBox="0 0 32 32"><path d="M8 5h12a5 5 0 0 1 0 10h-8a4 4 0 0 0 0 8h12a3 3 0 0 1 0 6h-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 5a3 3 0 0 0 0 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="pk-wave" viewBox="0 0 32 32"><path d="M3 20c3 0 3-2.5 6.5-2.5S13 20 16 20s3.5-2.5 6.5-2.5S26 20 29 20M3 26c3 0 3-2.5 6.5-2.5S13 26 16 26s3.5-2.5 6.5-2.5S26 26 29 26M16 3.5c3 3.8 4.8 6.4 4.8 8.8a4.8 4.8 0 0 1-9.6 0c0-2.4 1.8-5 4.8-8.8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-flask" viewBox="0 0 32 32"><path d="M12 4h8M13.5 4v8L6.2 25.3A2.2 2.2 0 0 0 8.1 28.5h15.8a2.2 2.2 0 0 0 1.9-3.2L18.5 12V4M9.2 20h13.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-cross" viewBox="0 0 32 32"><path d="M12.5 4.5h7v8h8v7h-8v8h-7v-8h-8v-7h8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="pk-leaf" viewBox="0 0 32 32"><path d="M6 26C6 13 13 6 27 5c0 14-7 21-19 21zM6 26l12-12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-target" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="1.8" fill="currentColor"/></symbol>
    <symbol id="pk-cog" viewBox="0 0 32 32"><circle cx="16" cy="16" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 3.5v4M16 24.5v4M3.5 16h4M24.5 16h4M7.2 7.2l2.8 2.8M22 22l2.8 2.8M7.2 24.8l2.8-2.8M22 10l2.8-2.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
'''

# Key Benefit infographics (48×48 line art; "a" = accent-coloured details)
_BI = {
'bi-thermo': '<path d="M17 8a4 4 0 0 1 8 0v20.5a7 7 0 1 1-8 0z"/><path class="a" d="M21 15v16"/><circle class="a f" cx="21" cy="34" r="3.2"/><path d="M33 10v8M29 14h8M30.2 11.2l5.6 5.6M35.8 11.2l-5.6 5.6"/><path class="a" d="M31 27h7M31 31h5"/>',
'bi-o2': '<circle cx="20" cy="23" r="13"/><circle class="a" cx="37" cy="11" r="5"/><circle cx="38" cy="32" r="3.5"/><circle class="a" cx="9" cy="41" r="2.5"/><circle cx="16.5" cy="22" r="5" stroke-width="2.2"/><path class="a" d="M24 24.6a2.4 2.4 0 1 1 4.4 1.3L24 31h4.8" stroke-width="2"/>',
'bi-heart': '<path d="M24 40S7 30 7 18a8.5 8.5 0 0 1 17-2 8.5 8.5 0 0 1 17 2c0 12-17 22-17 22z"/><path class="a" d="M4 24h9l3-6 5 12 4-9 3 3h16"/>',
'bi-droptemp': '<path d="M18 6c7 9 11 15 11 20.5a11 11 0 0 1-22 0C7 21 11 15 18 6z"/><path class="a" d="M12.5 27a5.5 5.5 0 0 0 5.5 5"/><path d="M35 12a3 3 0 0 1 6 0v17a5 5 0 1 1-6 0z"/><path class="a" d="M38 18v13"/>',
'bi-barrier': '<path d="M6 16h36M6 26h36M6 36h36M6 16v20M42 16v20M15 16v10M24 16v10M33 16v10M10 26v10M19 26v10M28 26v10M37 26v10"/><path class="a" d="M24 4l8 3v4.5c0 3.6-3.4 5.5-8 6.5-4.6-1-8-2.9-8-6.5V7z"/>',
'bi-microbes': '<rect x="6" y="9" width="17" height="8" rx="4" transform="rotate(-20 14.5 13)"/><circle class="a" cx="34" cy="13" r="6"/><circle cx="15" cy="34" r="7"/><rect class="a" x="27" y="29" width="16" height="7.5" rx="3.75" transform="rotate(25 35 32.75)"/><path class="a f" d="M14 32.5h.1M17 35.5h.1M33 11.5h.1"/>',
'bi-grain': '<path d="M24 42V14"/><path d="M24 22c-5 0-8-3-8-8 5 0 8 3 8 8zM24 22c5 0 8-3 8-8-5 0-8 3-8 8zM24 31c-5 0-8-3-8-8 5 0 8 3 8 8zM24 31c5 0 8-3 8-8-5 0-8 3-8 8zM24 13c-3-2-3-6 0-8 3 2 3 6 0 8z"/><path class="a" d="M6 40c3-4 6-6 10-6M42 40c-3-4-6-6-10-6"/>',
'bi-cells': '<path d="M14 8l8 4.5v9L14 26l-8-4.5v-9zM30 8l8 4.5v9L30 26l-8-4.5v-9zM22 22l8 4.5v9L22 40l-8-4.5v-9z"/><path class="a" d="M38 30v10M33 35h10"/>',
'bi-bacshield': '<path d="M24 4l16 6v11c0 11-7 18-16 22C15 39 8 32 8 21V10z"/><rect class="a" x="16" y="18" width="16" height="8" rx="4"/><path class="a" d="M14 14l20 16"/>',
'bi-macro': '<path d="M24 7c7 0 9 4 14 6s4 9 2 14-2 12-10 13-11-3-17-4-9-8-6-14 9-15 17-15z"/><circle class="a" cx="25" cy="24" r="6"/><circle class="a f" cx="13" cy="19" r="1.6"/><circle class="a f" cx="35" cy="31" r="1.6"/><circle class="a f" cx="31" cy="14" r="1.6"/>',
'bi-gut': '<path d="M13 8h18a7 7 0 0 1 0 14H18a5.5 5.5 0 0 0 0 11h17a4 4 0 0 1 0 8h-5"/><path d="M13 8a4.5 4.5 0 0 0 0 9"/><path class="a" d="M7 26v10M41 8v8M4 31h6M38 12h6"/>',
'bi-growth': '<path d="M6 42h36"/><path d="M10 42V32h6v10M21 42V25h6v17M32 42V17h6v25"/><path class="a" d="M8 24L20 14l7 5L40 7M33 7h7v7"/>',
'bi-antibody': '<path d="M24 42V26M24 26l-9-9M24 26l9-9M15 17l-5-5M33 17l5-5"/><path class="a" d="M11 21l-5-5M37 21l5-5M8 10l3 3M40 10l-3 3"/><circle class="a f" cx="24" cy="26" r="2"/>',
'bi-virus': '<circle cx="24" cy="24" r="10"/><path d="M24 14V7M24 34v7M14 24H7M34 24h7M17 17l-5-5M31 31l5 5M17 31l-5 5M31 17l5-5"/><circle class="a f" cx="24" cy="6" r="2"/><circle class="a f" cx="24" cy="42" r="2"/><circle class="a f" cx="6" cy="24" r="2"/><circle class="a f" cx="42" cy="24" r="2"/><circle class="a" cx="21" cy="22" r="2"/><circle class="a" cx="27" cy="27" r="1.5"/>',
'bi-leaf': '<path d="M8 40C8 21 19 9 41 7c0 22-12 33-33 33zM8 40l18-18"/><path class="a" d="M33 30l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM10 10l1.4-3.5L13 10l3.5 1.4L13 13l-1.6 3.5L10 13l-3.5-1.6z"/>',
'bi-liver': '<path d="M7 18c0-6 6-9 14-9 9 0 20 1 20 8 0 8-10 17-21 21-4 1.5-6-1-6-5 0-5-7-6-7-15z"/><path class="a" d="M24 14v12M18 20h12"/>',
'bi-immune': '<path d="M24 4l16 6v11c0 11-7 18-16 22C15 39 8 32 8 21V10z"/><path class="a" d="M24 15v14M17 22h14"/>',
'bi-oil': '<path d="M20 6c7 9 11 15 11 20.5a11 11 0 0 1-22 0C9 21 13 15 20 6z"/><path class="a" d="M14.5 27a5.5 5.5 0 0 0 5.5 5"/><path class="a" d="M36 20l7 2.5v5c0 5-3 8-7 10-4-2-7-5-7-10v-5z"/>',
'bi-molecule': '<circle cx="24" cy="24" r="5"/><circle cx="10" cy="12" r="4"/><circle class="a" cx="38" cy="12" r="4"/><circle class="a" cx="10" cy="38" r="4"/><circle cx="38" cy="38" r="4"/><path d="M20 21l-7-6M28 21l7-6M20 27l-7 8M28 27l7 8"/>',
'bi-absorb': '<path d="M5 40h38M8 40V26a4 4 0 0 1 8 0v14M20 40V22a4 4 0 0 1 8 0v18M32 40V26a4 4 0 0 1 8 0v14"/><path class="a" d="M12 6v10M9 13l3 3 3-3M24 4v10M21 11l3 3 3-3M36 6v10M33 13l3 3 3-3"/>',
'bi-gel': '<path d="M4 38h40"/><path d="M8 38c2-9 8-13 16-13s14 4 16 13"/><path class="a" d="M6 30c3-10 10-15 18-15s15 5 18 15"/><path class="a" d="M24 5v5M17 7l1.5 4.5M31 7l-1.5 4.5"/>',
'bi-bandage': '<rect x="5" y="17" width="38" height="14" rx="7" transform="rotate(-35 24 24)"/><rect class="a" x="18" y="17" width="12" height="14" rx="2" transform="rotate(-35 24 24)"/><path class="a f" d="M22 23h.1M26 25h.1M24 21h.1M24 27h.1"/>',
'bi-paw': '<ellipse cx="24" cy="32" rx="9" ry="7.5"/><ellipse cx="11" cy="21" rx="3.5" ry="4.5"/><ellipse cx="19" cy="13" rx="3.5" ry="4.5"/><ellipse cx="29" cy="13" rx="3.5" ry="4.5"/><ellipse cx="37" cy="21" rx="3.5" ry="4.5"/><path class="a" d="M24 28v8M20 32h8"/>',
'bi-spray': '<path d="M14 18h12v4l3 4v16H11V26l3-4zM16 18v-6h6l4-4h6M22 12v-1"/><path class="a f" d="M36 6h.1M40 10h.1M37 13h.1M42 15h.1M40 19h.1"/><path class="a" d="M15 32h10"/>',
}
def _accent(v):  # accent colour comes in through the inherited --bia custom property
    return v.replace('class="a f"', 'style="stroke:var(--bia);fill:var(--bia)"').replace('class="a"', 'style="stroke:var(--bia)"')
ICONS += ''.join(f'    <symbol id="{k}" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{_accent(v)}</g></symbol>\n' for k, v in _BI.items())


THEME = {'prokool': None, 'lamissure': ('#2E8F5E', '#E482B8', '#05201A', '#0A3A2B', '#0E4A38', '#1B6B4C', '86 179 128', '228 130 184', '#D8F5E6', '190 240 215'), 'lamissureplus': ('#7A4E9C', '#C9A3E8', '#120B22', '#24163F', '#33205A', '#4E2E80', '140 94 156', '201 163 232', '#EAD9F7', '220 195 245'), 'immunance': ('#3E55A8', '#ECCC5D', '#0A1130', '#16225A', '#1F2F72', '#2E4296', '78 101 173', '236 204 93', '#FBEFC4', '230 220 170'), 'metasync': ('#2F4FC8', '#60B6DC', '#06123A', '#0C2462', '#123182', '#1E4FB8', '53 84 206', '96 182 220', '#D2E6FF', '170 205 255'), 'nutra1': ('#1E8DB8', '#7FE0F0', '#03202C', '#063849', '#0A4A60', '#0E6A8C', '51 172 212', '127 224 240', '#D3F5FB', '170 235 250'), 'nutra8': ('#1F8FB0', '#6FD3B9', '#03221F', '#063A3F', '#0A4D55', '#0E6A70', '75 168 147', '55 160 206', '#D2F6EC', '170 240 225'), 'pathoblock': ('#0F72D8', '#58C4F5', '#021638', '#052C66', '#083C88', '#0B58C0', '10 76 231', '72 187 241', '#D6EEFF', '160 215 255')}
THEME_VARS = ('--pk', '--pk-sky', '--hb1', '--hb2', '--hb3', '--hglow', '--ga', '--gb', '--hi', '--rim')


def benefits_hub(P, name, icons):
    """All four benefits visible at once around the product: infographic cards on both sides, pack in the middle."""
    b = P['benefits']
    def card(i, side):
        t, d, img, alt, chip = b[i]
        return f'''<article class="pkg__c pkg__c--{side} rv" style="--i:{i}">
          <div class="pkg__gfx" aria-hidden="true"><span class="pkg__orbit"><i></i></span><span class="pkg__ico"><svg><use href="#{icons[i]}"/></svg></span><span class="pkg__n">0{i + 1}</span><span class="pkg__chip"><i></i>{chip}</span></div>
          <div class="pkg__body"><h3>{t}</h3><div class="pkg__d">{d}</div></div>
          <span class="pkg__link" aria-hidden="true"><i></i></span>
        </article>'''
    hub = f'''<div class="pkg__hub rv" aria-hidden="true">
          <span class="pkg__rings"><i></i><i></i><i></i></span>
          <span class="pkg__glow"></span>
          <img class="pkg__pack" src="{P['hero'][0].replace('.png', '.webp')}?v=2" alt="">
        </div>'''
    return f'''<!-- ============ KEY BENEFITS ============ -->
<section class="sec pkb pkb--hub" id="benefits">
  <div class="pkb__glow" aria-hidden="true"></div>
  <div class="wrap">
    <header class="pkb__head pkb__head--c rv">
      <p class="kicker kicker--l">{name}</p>
      <h2 class="h2">Key <span class="tint">Benefits</span></h2>
    </header>
    <div class="pkg">
        {card(0, 'l')}
        {hub}
        {card(2, 'r')}
        {card(1, 'l')}
        {card(3, 'r')}
    </div>
  </div>
</section>'''


def build(slug, idx, sprite, header, footer, products_in_carousel):
    P = PRODUCTS[slug]
    th = THEME.get(slug)
    if th:
        th = th + (' '.join(str(int(th[2][i:i + 2], 16)) for i in (1, 3, 5)), th[1])
    body_style = (' style="' + '; '.join(f'{k}: {v}' for k, v in zip(THEME_VARS + ('--hs', '--acc'), th)) + '"') if th else ''
    header = mark_active(header, P['file'])
    sprite = sprite.replace('  </defs>\n</svg>', ICONS + '  </defs>\n</svg>')
    name = P['name']

    rnd = random.Random(7)
    bubbles = ''.join(f'<i style="--x:{rnd.uniform(2, 98):.1f}%;--s:{rnd.uniform(6, 22):.0f}px;--d:{rnd.uniform(7, 16):.1f}s;--t:-{rnd.uniform(0, 16):.1f}s"></i>' for _ in range(22))
    sp_li = ''.join(f'<li><span class="pk-sp__art" style="--m:url(/assets/img/species/{SP_ART[s]}.png)"></span>{s}</li>' for s in P['species'])
    # Technical Specification shows the species as icons only (name kept for screen readers / hover)
    sp_ic = ''.join(f'<li title="{s}"><span class="pk-sp__art" style="--m:url(/assets/img/species/{SP_ART[s]}.png)"></span><span class="sr">{s}</span></li>' for s in P['species'])
    me = next((c for c in products_in_carousel if c['slug'] == slug), None)
    # brochures are sent by the team after the form is submitted (26.11.26), so no direct download link
    bro_doc, bro_href = (me['lead'] if me and me.get('lead') else f"{re.sub('<[^>]+>', '', P['name'])} Brochure"), '#'

    panels = ''.join(f'''<article class="pkx__p{' is-on' if i == 0 else ''}" data-i="{i}">
          <img class="pkx__img" src="{img}" alt="{alt}" loading="lazy">
          <span class="pkx__shade" aria-hidden="true"></span>
          <button class="pkx__hit" type="button" role="tab" id="pkt-{i}" aria-controls="pkb-{i}" aria-selected="{'true' if i == 0 else 'false'}" data-i="{i}"><span class="sr">{t}</span></button>
          <div class="pkx__closed" aria-hidden="true"><span class="pkx__n">0{i + 1}</span><span class="pkx__vt">{t}</span><span class="pkx__plus"><svg class="ic ic--sm"><use href="#i-arrow"/></svg></span></div>
          <div class="pkx__open" role="tabpanel" id="pkb-{i}" aria-labelledby="pkt-{i}">
            <span class="pkx__chip"><i></i>{chip}</span>
            <span class="pkx__big" aria-hidden="true">0{i + 1}</span>
            <h3>{t}</h3>
            <div class="pkx__desc">{d}</div>
          </div>
          <i class="pkx__bar" aria-hidden="true"><em></em></i>
        </article>''' for i, (t, d, img, alt, chip) in enumerate(P['benefits']))

    # every other product, linked to its own page
    more = ''
    for c in products_in_carousel:
        if c['slug'] == slug:
            continue
        more += f'''<li><a class="pkm__card" href="{PRODUCTS[c['slug']]['file']}" style="--pack:{c['pack']}">
        <span class="pkm__img"><img src="{c['img']}" alt="{c['name']}" loading="lazy"></span>
        <span class="pkm__body"><span class="tag {c['tc']}">{c['tt']}</span><b>{c['name']}</b><small>{c['sub']}</small><span class="pkm__go">View Product <svg class="ic ic--sm"><use href="#i-arrow"/></svg></span></span>
      </a></li>'''

    cta = re.search(r'<section class="sec sec--tight" id="contact">.*?</section>', idx, re.S)[0].replace('id="contact"', 'id="help"')
    hero_imgs = [h.replace('.png', '.webp') + '?v=2' for h in P['hero']]  # cut-outs were cleaned on 23.11.26
    duo = len(hero_imgs) == 2
    bottle = f'<img src="{hero_imgs[0]}" alt="{name} pack">' + (f'<img class="pkh__back" src="{hero_imgs[1]}" alt="" aria-hidden="true">' if duo else '')
    long = ' pkh__name--long' if P.get('long') or len(re.sub('<[^>]+>', '', P['h1'])) > 11 else ''

    slider = f'''<!-- ============ KEY BENEFITS ============ -->
<section class="sec pkb" id="benefits">
  <div class="pkb__glow" aria-hidden="true"></div>
  <div class="wrap">
    <header class="pkb__head rv">
      <div>
        <p class="kicker kicker--l">{name}</p>
        <h2 class="h2">Key <span class="tint">Benefits</span></h2>
      </div>
      <div class="pkb__ctrl">
        <button class="pkb__arrow" type="button" id="pkPrev" aria-label="Previous benefit"><svg class="ic ic--sm"><use href="#i-arrow-l"/></svg></button>
        <span class="pkb__count"><b id="pkNum">01</b> / 0{len(P['benefits'])}</span>
        <button class="pkb__arrow" type="button" id="pkNext" aria-label="Next benefit"><svg class="ic ic--sm"><use href="#i-arrow"/></svg></button>
      </div>
    </header>
    <div class="pkx rv" id="pkBen" role="tablist" aria-label="Key benefits">
        {panels}
    </div>
  </div>
</section>
'''
    BENEFITS = benefits_hub(P, name, BEN_IC[slug]) if P.get('ben_layout', 'hub') == 'hub' else slider
    main = f'''<main id="main">

<!-- ============ BANNER ============ -->
<section class="pkh" id="top" data-hero>
  <div class="pkh__bg" aria-hidden="true"><span class="pkh__aurora pkh__aurora--a"></span><span class="pkh__aurora pkh__aurora--b"></span><span class="pkh__grid"></span><span class="pkh__bubbles">{bubbles}</span></div>
  <div class="wrap pkh__in">
    <div class="pkh__copy">
      <nav class="pk-crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="solutions.html">Solutions</a><span aria-hidden="true">/</span><span>{name}</span></nav>
      <h1 class="pkh__name{long} up" style="--d:2"><span>{P['h1']}</span></h1>
      <p class="pkh__head up" style="--d:3">{P['headline']}</p>
      <p class="pkh__lead up" style="--d:4">{P['lead']}</p>
      <ul class="pk-sp up" style="--d:5" aria-label="Target species">{sp_li}</ul>
      <div class="pkh__ctas up" style="--d:6">
        <a class="btn btn--leaf" href="{bro_href}" data-lead="{bro_doc}">Download Brochure <svg class="ic ic--sm"><use href="#i-down"/></svg></a>
        <a class="btn btn--glass" href="#help">Talk to Our Experts <svg class="ic ic--sm"><use href="#i-chat"/></svg></a>
      </div>
    </div>
    <div class="pkh__stage up" style="--d:3" id="pkStage">
      <span class="pkh__halo" aria-hidden="true"></span>
      <span class="pkh__ring" aria-hidden="true"></span><span class="pkh__ring pkh__ring--2" aria-hidden="true"></span><span class="pkh__ring pkh__ring--3" aria-hidden="true"></span>
      <div class="pkh__bottle{' is-duo' if duo else ''}" id="pkBottle">{bottle}</div>
      <span class="pkh__floor" aria-hidden="true"></span>
    </div>
  </div>
  <svg class="pkh__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C180 30 360 30 540 62s360 50 540 18S1320 20 1440 44V120H0z"/></svg>
</section>

<!-- ============ TECHNICAL SPECIFICATIONS ============ -->
<section class="sec pks" id="specs">
  <div class="wrap">
    <div class="pks__panel rv">
      <div class="pks__show" aria-hidden="true">
        <span class="pks__rings"><i></i><i></i><i></i></span>
        <img class="pks__bottle" src="{hero_imgs[-1] if duo else hero_imgs[0]}" alt="" loading="lazy">
      </div>
      <div class="pks__sheet">
        <header class="pks__head">
          <p class="kicker">{name}</p>
          <h2 class="h2">Technical <span class="tint">Specifications</span></h2>
        </header>
        <dl class="pks__rows">
          <div class="pks__row" style="--i:0">
            <span class="pks__ic"><svg><use href="#pk-species"/></svg></span>
            <dt>Target Species</dt>
            <dd><ul class="pks__sp pks__sp--ic" aria-label="{P['species_text']}">{sp_ic}</ul></dd>
          </div>
          <div class="pks__row" style="--i:1">
            <span class="pks__ic"><svg><use href="#pk-leaf"/></svg></span>
            <dt>Composition</dt>
            <dd>{P['composition']}</dd>
          </div>
          <div class="pks__row" style="--i:2">
            <span class="pks__ic"><svg><use href="#pk-target"/></svg></span>
            <dt>Indication</dt>
            <dd>{P['indication']}</dd>
          </div>
          <div class="pks__row" style="--i:3">
            <span class="pks__ic"><svg><use href="#pk-cog"/></svg></span>
            <dt>Mechanism of Action</dt>
            <dd>{P['moa']}</dd>
          </div>
          <div class="pks__row" style="--i:4">
            <span class="pks__ic"><svg><use href="#pk-pack"/></svg></span>
            <dt>Packaging</dt>
            <dd>{P['packaging']}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</section>

{BENEFITS}

<!-- ============ MORE SOLUTIONS ============ -->
<section class="sec pkm">
  <div class="wrap">
    <header class="pkm__head rv">
      <div><p class="kicker">Solutions</p><h2 class="h2">Explore More <span class="tint">Solutions</span></h2></div>
      <a class="btn btn--line" href="solutions.html">View All <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
    </header>
    <ul class="pkm__grid rv">{more}</ul>
  </div>
</section>

<!-- ============ HELP CTA (same as the home page) ============ -->
{cta}

</main>
'''
    plain = re.sub('<[^>]+>', '', name)
    head = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{plain} — Solutions — Nutranovel Additives</title>
  <meta name="description" content="{P['desc']}">
  <meta name="theme-color" content="#0B3A4A">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="preload" as="image" href="{hero_imgs[0]}">
  <link rel="stylesheet" href="assets/css/style.css?v=61">
  <link rel="stylesheet" href="assets/css/product.css?v=9">
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="pk-page"{body_style}>

'''
    lead = re.search(r'<dialog class="lead".*?</dialog>', idx, re.S)[0]
    tail = f'''

<a class="totop" id="totop" href="#top" aria-label="Back to top"><svg class="totop__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="ic ic--sm totop__ic"><use href="#i-arrow"/></svg></a>
{lead}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/chrome.js?v=9" defer></script>
<script src="assets/js/product.js?v=3" defer></script>
<script src="assets/js/lead.js?v=1" defer></script>
</body>
</html>
'''
    page = head + sprite + '\n\n<a class="skip" href="#main">Skip to content</a>\n<div class="progress" id="progress" aria-hidden="true"></div>\n\n' + header + main + '\n' + footer + tail
    open(P['file'], 'w', encoding='utf8').write(page)
    return P['file']


def carousel(idx):
    """Name, colour, tag, tagline and pack photo of each product, read from the home page carousel."""
    out = []
    for art in re.findall(r'<article class="fslide[^"]*"[^>]*>.*?</article>', idx, re.S):
        nm = re.search(r'aria-label="([^"]+)"', art)[1]
        tag = re.search(r'<span class="tag (tag--[a-z]+)">([^<]+)</span>', art)
        out.append(dict(name=nm, slug=re.sub(r'[^a-z0-9]', '', nm.lower()),
                        img=re.findall(r'<img class="pk (pk--\w+)" src="([^"]+)"', art)[-1][1],
                        tc=tag[1], tt=tag[2], pack=re.search(r'--pack:(#[0-9A-Fa-f]+)', art)[1],
                        sub=re.search(r'<p class="fslide__sub">([^<]+)</p>', art)[1]))
        bro = re.search(r'<a class="btn btn--ghost" href="([^"]*)" data-lead="([^"]+)"', art)
        if bro:
            out[-1].update(href=bro[1], lead=bro[2])
    return out


if __name__ == '__main__':
    idx = open('index.html', encoding='utf8').read()
    sprite, header, footer = parts(idx)
    car = carousel(idx)
    for s in (sys.argv[1:] or PRODUCTS):
        print('built', build(s, idx, sprite, header, footer, car))
