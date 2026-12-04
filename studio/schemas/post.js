import { defineField, defineType, defineArrayMember } from 'sanity';

export const PRODUCTS = [
  { title: 'ProKooL®', value: 'prokool' }, { title: 'Lamissure®', value: 'lamissure' },
  { title: 'Lamissure® Plus', value: 'lamissure-plus' }, { title: 'Immunance™', value: 'immunance' },
  { title: 'Metasync™', value: 'metasync' }, { title: 'Nutra1', value: 'nutra1' },
  { title: 'Nutra8', value: 'nutra8' }, { title: 'PathOBlock™', value: 'pathoblock' },
];
export const CATEGORIES = ['Poultry', 'Swine', 'Aquaculture', 'One Health'];

export default defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: r => r.required() }),
    defineField({
      name: 'slug', title: 'Web address', type: 'slug',
      description: 'The page will be at nutranovel.com/blog-<this>. Click Generate after typing the title. Do not change it once published.',
      options: { source: 'title', maxLength: 80 }, validation: r => r.required(),
    }),
    defineField({ name: 'category', type: 'string', options: { list: CATEGORIES, layout: 'radio' }, validation: r => r.required() }),
    defineField({ name: 'badge', title: 'Product badge', type: 'string', description: 'Small label on the card, e.g. ProKooL® or Immunance™ (optional).' }),
    defineField({ name: 'publishedAt', title: 'Published on', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10), validation: r => r.required() }),
    defineField({
      name: 'mainImage', title: 'Main image', type: 'image', options: { hotspot: true },
      description: 'Wide photo, at least 1600 px wide.', validation: r => r.required(),
    }),
    defineField({
      name: 'excerpt', title: 'Short summary', type: 'text', rows: 3,
      description: 'Shown on the blog list and in Google results (about 160 characters).', validation: r => r.required().max(300),
    }),
    defineField({
      name: 'body', title: 'Article', type: 'array', validation: r => r.required(),
      description: 'Use "Heading 2" / "Heading 3" for section titles: they build the "On this page" list. "Sub-heading" looks like Heading 3 but is not listed.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Sub-heading (not in contents list)', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' },
              { title: 'Superscript', value: 'sup' }, { title: 'Subscript', value: 'sub' },
            ],
            annotations: [{ name: 'link', type: 'object', title: 'Link', fields: [{ name: 'href', type: 'url', title: 'URL', validation: r => r.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] }) }] }],
          },
        }),
        defineArrayMember({
          type: 'image', options: { hotspot: true },
          fields: [
            { name: 'alt', type: 'string', title: 'Image description (for Google and screen readers)' },
            { name: 'caption', type: 'string', title: 'Caption (optional)' },
          ],
        }),
        defineArrayMember({
          type: 'object', name: 'productCard', title: 'Featured product card',
          fields: [{ name: 'product', type: 'string', title: 'Product', options: { list: PRODUCTS }, validation: r => r.required() }],
          preview: { select: { title: 'product' }, prepare: ({ title }) => ({ title: `Featured product: ${title}` }) },
        }),
        defineArrayMember({
          type: 'object', name: 'faq', title: 'FAQ (questions & answers)',
          fields: [{
            name: 'items', type: 'array', title: 'Questions',
            of: [{ type: 'object', name: 'qa', fields: [
              { name: 'question', type: 'string', validation: r => r.required() },
              { name: 'answer', type: 'array', of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }] }] },
            ], preview: { select: { title: 'question' } } }],
          }],
          preview: { select: { items: 'items' }, prepare: ({ items }) => ({ title: `FAQ (${(items || []).length} questions)` }) },
        }),
        defineArrayMember({
          type: 'object', name: 'references', title: 'References list',
          fields: [
            { name: 'title', type: 'string', initialValue: 'Key References' },
            { name: 'items', type: 'array', title: 'References', of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }], lists: [] }] },
          ],
          preview: { select: { title: 'title', items: 'items' }, prepare: ({ title, items }) => ({ title: `${title || 'References'} (${(items || []).length})` }) },
        }),
      ],
    }),
    defineField({ name: 'mins', title: 'Reading time (minutes)', type: 'number', description: 'Optional. Leave empty and it is calculated from the article length.' }),
    defineField({ name: 'order', title: 'Sort order', type: 'number', hidden: true }),
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'mainImage' } },
});
