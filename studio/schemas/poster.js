import { defineField, defineType } from 'sanity';

/* A magazine feature on the Posters page. Visitors request the issue with a form and the PDF is emailed to them. */
export default defineType({
  name: 'poster',
  title: 'Poster / magazine feature',
  type: 'document',
  fields: [
    defineField({ name: 'magazine', title: 'Magazine name', type: 'string', validation: r => r.required() }),
    defineField({ name: 'issn', title: 'ISSN or small note above the name (optional)', type: 'string', description: 'e.g. ISSN 1151-8407' }),
    defineField({ name: 'year', type: 'number', validation: r => r.required().integer().min(1990).max(2100) }),
    defineField({ name: 'summary', title: 'Short description', type: 'text', rows: 2, validation: r => r.required() }),
    defineField({ name: 'pages', title: 'Page references', type: 'array', of: [{ type: 'string' }], description: 'e.g. "Page- 10". One per line.' }),
    defineField({
      name: 'request', title: 'Document name in the request email', type: 'string',
      description: 'e.g. "Gulf Agriculture (September- October 2025) — ProKooL advertisement, page 10"', validation: r => r.required(),
    }),
    defineField({
      name: 'advert', title: 'Advertisement / article image', type: 'image', validation: r => r.required(),
      fields: [{ name: 'alt', title: 'Description (for screen readers)', type: 'string', validation: r => r.required() }],
    }),
    defineField({
      name: 'cover', title: 'Magazine cover (optional)', type: 'image', description: 'Shown behind the advertisement.',
      fields: [{ name: 'alt', title: 'Description', type: 'string' }],
    }),
    defineField({ name: 'product', title: 'Product to link ("Explore …" button)', type: 'reference', to: [{ type: 'product' }] }),
    defineField({ name: 'pdf', title: 'Magazine issue (PDF)', type: 'file', options: { accept: 'application/pdf' }, validation: r => r.required() }),
    defineField({
      name: 'fileName', title: 'PDF file name', type: 'slug', description: 'Name of the PDF when emailed. Click Generate.',
      options: { source: doc => `${doc.magazine || ''} ${doc.year || ''}`, maxLength: 70 }, validation: r => r.required(),
    }),
    defineField({ name: 'order', title: 'Position', type: 'number', description: '1 = first.', validation: r => r.required().integer().min(1) }),
  ],
  orderings: [{ title: 'Position', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'magazine', year: 'year', media: 'advert' }, prepare: ({ title, year, media }) => ({ title, subtitle: String(year || ''), media }) },
});
