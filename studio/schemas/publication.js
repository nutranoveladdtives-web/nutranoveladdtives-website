import { defineField, defineType } from 'sanity';

/* A paper on the Scientific Publications page. Visitors request it with a form and the PDF is emailed to them. */
export default defineType({
  name: 'publication',
  title: 'Scientific publication',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Paper title', type: 'text', rows: 2, validation: r => r.required() }),
    defineField({ name: 'journal', type: 'string', validation: r => r.required() }),
    defineField({ name: 'year', type: 'number', validation: r => r.required().integer().min(1990).max(2100) }),
    defineField({ name: 'authors', type: 'string', description: 'e.g. Guha A. A., Barsinge P. H., Kini A. C.', validation: r => r.required() }),
    defineField({ name: 'keywords', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, description: 'Type a keyword and press Enter (shown with #).' }),
    defineField({
      name: 'image', title: 'Picture', type: 'image', options: { hotspot: true }, validation: r => r.required(),
      fields: [{ name: 'alt', title: 'Description (for screen readers)', type: 'string', validation: r => r.required() }],
    }),
    defineField({ name: 'pdf', title: 'Full paper (PDF)', type: 'file', options: { accept: 'application/pdf' }, validation: r => r.required() }),
    defineField({
      name: 'fileName', title: 'PDF file name', type: 'slug',
      description: 'Name of the PDF when emailed. Click Generate.',
      options: { source: doc => `${doc.journal || ''} ${doc.year || ''} ${(doc.title || '').split(/\s+/).slice(0, 6).join(' ')}`, maxLength: 70 },
      validation: r => r.required(),
    }),
    defineField({ name: 'order', title: 'Position within the year', type: 'number', description: 'Papers are listed newest year first; this orders papers of the same year (1 = first).' }),
  ],
  orderings: [{ title: 'Newest first', name: 'year', by: [{ field: 'year', direction: 'desc' }, { field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', journal: 'journal', year: 'year', media: 'image' }, prepare: ({ title, journal, year, media }) => ({ title, subtitle: `${journal || ''} (${year || ''})`, media }) },
});
