import { defineField, defineType } from 'sanity';

/* The About Us page. Layout, icons and animations stay in the website code; this holds the words and photos.
   Headings are split in two: the second part is shown in the green accent colour. */
const img = (name, title, description) => defineField({
  name, title, type: 'image', options: { hotspot: true }, description,
  fields: [{ name: 'alt', type: 'string', title: 'Image description (for Google and screen readers)' }],
});
const heading = (group, title = 'Heading') => [
  defineField({ name: `${group}Heading`, title, type: 'string', group }),
  defineField({ name: `${group}Accent`, title: `${title} – green part`, type: 'string', group }),
];
const para = (name, title, group, rows = 4) => defineField({ name, title, type: 'text', rows, group });

const GROUPS = ['hero', 'overview', 'value', 'partnerships', 'phytogenics', 'commitment'];

export default defineType({
  name: 'aboutPage',
  title: 'About Us page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Top banner', default: true },
    { name: 'overview', title: 'Overview' },
    { name: 'value', title: 'Practical Value' },
    { name: 'partnerships', title: 'Partnerships' },
    { name: 'phytogenics', title: 'Why Phytogenics' },
    { name: 'commitment', title: 'Our Commitment' },
    { name: 'board', title: 'Board of Directors' },
    { name: 'seo', title: 'Google / SEO' },
  ],
  fields: [
    // top banner
    ...heading('hero', 'Banner heading'),
    img('heroImage', 'Banner background photo', 'Wide photo, at least 1920 px wide.'),
    defineField({ name: 'established', title: 'Year established', type: 'string', group: 'hero' }),
    defineField({ name: 'factories', title: 'Manufacturing facilities', type: 'string', group: 'hero' }),
    defineField({ name: 'office', title: 'Corporate office', type: 'string', group: 'hero' }),
    // overview
    ...heading('overview'),
    para('overviewLead', 'First paragraph (larger text)', 'overview'),
    para('overviewBody', 'Second paragraph', 'overview'),
    defineField({ name: 'disciplines', title: 'Disciplines (4 items)', type: 'array', of: [{ type: 'string' }], group: 'overview', validation: r => r.length(4) }),
    img('overviewImageA', 'Large photo'),
    img('overviewImageB', 'Small photo'),
    // value
    ...heading('value'),
    para('valueIntro', 'Introduction', 'value', 2),
    defineField({ name: 'valuePoints', title: 'Points (4 cards)', type: 'array', of: [{ type: 'string' }], group: 'value', validation: r => r.length(4) }),
    para('valueQuote', 'Highlighted statement', 'value', 3),
    para('valueBody', 'Paragraph under the statement', 'value'),
    img('valueImage', 'Photo beside the statement'),
    // partnerships
    ...heading('partnerships'),
    para('partnershipsBody', 'Paragraph', 'partnerships', 5),
    img('partnershipsImage', 'Background photo'),
    // phytogenics
    ...heading('phytogenics'),
    para('phytogenicsBody1', 'First paragraph', 'phytogenics', 5),
    para('phytogenicsBody2', 'Second paragraph', 'phytogenics', 5),
    img('phytogenicsImage', 'Photo'),
    // commitment
    ...heading('commitment'),
    para('commitmentLead', 'First paragraph (larger text)', 'commitment'),
    para('commitmentBody', 'Second paragraph', 'commitment'),
    img('commitmentImage', 'Photo'),
    // board
    defineField({
      name: 'board', title: 'Board of Directors', type: 'array', group: 'board',
      description: 'Drag to change the order. Use the crop/hotspot tool on each photo to keep the face in the card.',
      of: [{
        type: 'object', name: 'director',
        fields: [
          { name: 'name', type: 'string', validation: r => r.required() },
          { name: 'role', type: 'string', title: 'Position', validation: r => r.required() },
          { name: 'photo', type: 'image', options: { hotspot: true }, validation: r => r.required(),
            fields: [{ name: 'alt', type: 'string', title: 'Image description (for Google and screen readers)', description: 'Empty = the name.' }] },
        ],
        preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
      }],
    }),
    // seo
    defineField({ name: 'seoDescription', title: 'Google description', type: 'text', rows: 3, group: 'seo', validation: r => r.max(300) }),
  ].map(f => (f.group ? f : { ...f, group: GROUPS.find(g => f.name.startsWith(g)) })),
  preview: { prepare: () => ({ title: 'About Us page' }) },
});
