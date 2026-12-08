import { defineField, defineType, defineArrayMember } from 'sanity';

/* A product under Solutions. It appears on the home page slider, the Solutions page, its own page
   (nutranovel.com/<web address>), the header menus, site search and "Explore more solutions". */

export const SPECIES = [
  { title: 'Poultry', value: 'poultry' }, { title: 'Cattle', value: 'cattle' }, { title: 'Aquaculture', value: 'aquaculture' },
  { title: 'Swine', value: 'swine' }, { title: 'Companion Animal', value: 'companion' },
];
const PAGE_SPECIES = ['Poultry', 'Swine', 'Cattle', 'Shrimp', 'Fish', 'Dogs'];
const SCHEMES = [
  { title: 'Blue + teal tag (as ProKooL)', value: 'teal' },
  { title: 'Green + pink (as Lamissure)', value: 'pink' },
  { title: 'Purple (as Lamissure Plus)', value: 'violet' },
  { title: 'Indigo + gold (as Immunance)', value: 'amber' },
  { title: 'Royal blue (as Metasync)', value: 'blue' },
  { title: 'Cyan (as Nutra1)', value: 'cyan' },
  { title: 'Teal green (as Nutra8)', value: 'green' },
  { title: 'Sky blue (as PathOBlock)', value: 'sky' },
];
const ICONS = [
  ['bi-thermo', 'Thermometer'], ['bi-o2', 'Oxygen O₂'], ['bi-heart', 'Heart'], ['bi-droptemp', 'Water drop + temperature'],
  ['bi-barrier', 'Barrier / shield wall'], ['bi-microbes', 'Microbes'], ['bi-grain', 'Grain / feed'], ['bi-cells', 'Cells'],
  ['bi-bacshield', 'Bacteria shield'], ['bi-macro', 'Macrophage'], ['bi-gut', 'Gut'], ['bi-growth', 'Growth chart'],
  ['bi-antibody', 'Antibody'], ['bi-virus', 'Virus'], ['bi-leaf', 'Leaf'], ['bi-liver', 'Liver'], ['bi-immune', 'Immune shield'],
  ['bi-oil', 'Oil drop'], ['bi-molecule', 'Molecule'], ['bi-absorb', 'Absorption'], ['bi-gel', 'Gel'], ['bi-bandage', 'Bandage'],
  ['bi-paw', 'Paw'], ['bi-spray', 'Spray'],
].map(([value, title]) => ({ value, title }));

/* Plain paragraphs with italic / bold / superscript only. */
const simpleText = (extra = {}) => ({
  type: 'array',
  of: [defineArrayMember({
    type: 'block',
    styles: [{ title: 'Normal', value: 'normal' }],
    lists: extra.lists ? [{ title: 'Bullet', value: 'bullet' }] : [],
    marks: {
      decorators: [{ title: 'Italic', value: 'em' }, { title: 'Bold', value: 'strong' }, { title: 'Superscript', value: 'sup' }, { title: 'Subscript', value: 'sub' }],
      annotations: [],
    },
  })],
});

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'card', title: 'Card & slider', default: true },
    { name: 'page', title: 'Product page' },
    { name: 'benefits', title: 'Key benefits' },
    { name: 'files', title: 'Images & brochure' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Product name', type: 'string', group: 'card', description: 'Without ® or ™, e.g. ProKooL', validation: r => r.required() }),
    defineField({
      name: 'mark', title: 'Trademark sign', type: 'string', group: 'card', initialValue: '',
      options: { list: [{ title: '®', value: '®' }, { title: '™', value: '™' }, { title: 'None', value: '' }], layout: 'radio', direction: 'horizontal' },
    }),
    defineField({
      name: 'slug', title: 'Web address', type: 'slug', group: 'card',
      description: 'The page will be at nutranovel.com/<this>. Click Generate. Do not change it once published.',
      options: { source: 'name', maxLength: 40, slugify: s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') },
      validation: r => r.required().custom(s => (!s?.current || /^(?!blog-)[a-z0-9-]+$/.test(s.current) ? true : 'Lowercase letters, numbers and dashes only, not starting with "blog-"')),
    }),
    defineField({ name: 'order', title: 'Position', type: 'number', group: 'card', description: 'Order in lists and the home page slider (1 = first).', validation: r => r.required().integer().min(1) }),
    defineField({ name: 'tag', title: 'Category tag', type: 'string', group: 'card', description: 'e.g. Anti-Stress, Gut Health', validation: r => r.required() }),
    defineField({ name: 'colour', title: 'Colour scheme', type: 'string', group: 'card', options: { list: SCHEMES }, initialValue: 'teal', validation: r => r.required() }),
    defineField({ name: 'summary', title: 'Short tagline', type: 'string', group: 'card', description: 'One line under the name on cards, e.g. "The preventive anti-stress solution".', validation: r => r.required() }),
    defineField({ name: 'description', title: 'Description (home page slider & Solutions pop-up)', type: 'text', rows: 4, group: 'card', validation: r => r.required() }),
    defineField({ name: 'highlights', title: 'Three key points (ticks)', type: 'array', of: [{ type: 'string' }], group: 'card', validation: r => r.required().min(1).max(4) }),
    defineField({ name: 'species', title: 'Species (filters & icons)', type: 'array', of: [{ type: 'string' }], group: 'card', options: { list: SPECIES }, validation: r => r.required().min(1) }),

    defineField({ name: 'pageName', title: 'Name on the product page (optional)', type: 'string', group: 'page', description: 'Only if different from name + sign, e.g. "Lamissure® Plus" or "METASYNC™".' }),
    defineField({ name: 'headline', title: 'Banner headline', type: 'string', group: 'page', validation: r => r.required() }),
    defineField({ name: 'lead', title: 'Banner text', type: 'text', rows: 3, group: 'page', validation: r => r.required() }),
    defineField({
      name: 'pageSpecies', title: 'Target species shown on the page', type: 'array', of: [{ type: 'string' }], group: 'page',
      options: { list: PAGE_SPECIES }, description: 'Leave empty to use the species above.',
    }),
    defineField({ name: 'composition', title: 'Composition', group: 'page', description: 'Use Italic for botanical names.', ...simpleText(), validation: r => r.required() }),
    defineField({ name: 'indication', title: 'Indication', type: 'text', rows: 2, group: 'page', validation: r => r.required() }),
    defineField({ name: 'moa', title: 'Mechanism of action', type: 'text', rows: 3, group: 'page', validation: r => r.required() }),
    defineField({ name: 'packaging', title: 'Packaging', type: 'string', group: 'page', description: 'e.g. 1 L, 25 Kg', validation: r => r.required() }),
    defineField({ name: 'seoTitle', title: 'Google title (optional)', type: 'string', group: 'page', description: 'About 50–60 characters, shown as the blue link in Google. Empty = "<name> — Solutions — Nutranovel Additives".' }),
    defineField({ name: 'seoDescription', title: 'Google description', type: 'text', rows: 2, group: 'page', description: 'About 150 characters, shown in Google results.' }),

    defineField({
      name: 'benefits', title: 'Key benefits (4)', type: 'array', group: 'benefits', validation: r => r.required().length(4),
      of: [defineArrayMember({
        type: 'object', name: 'benefit',
        fields: [
          { name: 'title', type: 'string', validation: r => r.required() },
          { name: 'chip', title: 'Small label', type: 'string', description: 'e.g. SpO₂, Cardiotonic', validation: r => r.required() },
          { name: 'icon', type: 'string', options: { list: ICONS }, validation: r => r.required() },
          { name: 'body', title: 'Text', ...simpleText({ lists: true }), validation: r => r.required() },
        ],
        preview: { select: { title: 'title', subtitle: 'chip' } },
      })],
    }),

    defineField({
      name: 'packImages', title: 'Pack photos (cards & slider)', type: 'array', group: 'files',
      description: 'Pack on a plain light background, 900 px tall. One or two (e.g. sack + bottle; the last one is used on small cards).',
      validation: r => r.required().min(1).max(2),
      of: [defineArrayMember({
        type: 'object', name: 'pack',
        fields: [
          { name: 'image', type: 'image', validation: r => r.required(),
            fields: [{ name: 'alt', title: 'Image description (for Google and screen readers)', type: 'string', description: 'Empty = "<name> <shape> pack".' }] },
          { name: 'shape', type: 'string', options: { list: ['bottle', 'sack', 'spray'], layout: 'radio', direction: 'horizontal' }, initialValue: 'bottle', validation: r => r.required() },
        ],
        preview: { select: { media: 'image', title: 'shape' } },
      })],
    }),
    defineField({
      name: 'cutouts', title: 'Cut-out pack images (product page)', type: 'array', group: 'files', of: [{ type: 'image' }],
      description: 'Transparent PNG of the pack, about 1200 px tall. Two images show side by side (front one first).',
      validation: r => r.required().min(1).max(2),
    }),
    defineField({
      name: 'brochure', title: 'Brochure (PDF)', type: 'file', group: 'files', options: { accept: 'application/pdf' },
      description: 'Kept for reference at /assets/docs/brochures/<web address>-brochure.pdf. Not emailed automatically: the sales team sends brochures to visitors who request one.',
    }),
  ],
  orderings: [{ title: 'Position', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { name: 'name', mark: 'mark', tag: 'tag', media: 'packImages.0.image' },
    prepare: ({ name, mark, tag, media }) => ({ title: `${name || 'New product'}${mark || ''}`, subtitle: tag, media }),
  },
});
