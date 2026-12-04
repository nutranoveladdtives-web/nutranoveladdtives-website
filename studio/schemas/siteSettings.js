import { defineField, defineType } from 'sanity';

/* Contact details used across the site: footer, header "Reach Us", "Talk to Our Experts" sections,
   product pop-ups, careers and legal pages. */
export default defineType({
  name: 'siteSettings',
  title: 'Contact details',
  type: 'document',
  fields: [
    defineField({
      name: 'phone', title: 'Phone number', type: 'string',
      description: 'Shown as typed, e.g. +91 98926 27362. Include the country code; the call link is made from it.',
      validation: r => r.required().regex(/^\+?[\d\s()-]{7,20}$/, { name: 'phone number' }),
    }),
    defineField({ name: 'salesEmail', title: 'Sales / enquiries email', type: 'string', validation: r => r.required().email() }),
    defineField({ name: 'hrEmail', title: 'Careers (HR) email', type: 'string', validation: r => r.required().email() }),
    defineField({ name: 'address', title: 'Address (footer)', type: 'text', rows: 2, validation: r => r.required() }),
    defineField({ name: 'linkedin', title: 'LinkedIn page', type: 'url', validation: r => r.required() }),
  ],
  preview: { prepare: () => ({ title: 'Contact details' }) },
});
