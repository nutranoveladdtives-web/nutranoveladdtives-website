import { defineField, defineType } from 'sanity';
import { COUNTRIES } from './countries';

/* An export destination on the Distribution Network page: highlighted on the map with a pin and a route from India,
   listed under the map and in the banner card, and counted in "Countries". */
export default defineType({
  name: 'distributionCountry',
  title: 'Export country',
  type: 'document',
  fields: [
    defineField({
      name: 'country', title: 'Country', type: 'string', options: { list: COUNTRIES },
      description: 'Pick from the list: the country is outlined on the map and the pin is placed automatically.',
      validation: r => r.required(),
    }),
    defineField({ name: 'label', title: 'Name shown (optional)', type: 'string', description: 'Only if it should read differently from the list, e.g. "USA".' }),
    defineField({ name: 'code', title: 'Two-letter code', type: 'string', description: 'Shown in the banner card, e.g. MX for Mexico.', validation: r => r.required().length(2) }),
    defineField({ name: 'order', title: 'Position', type: 'number', description: '1 = first in the lists.', validation: r => r.required().integer().min(1) }),
    defineField({
      name: 'labelPosition', title: 'Name label on the map', type: 'string', initialValue: 'above',
      options: { list: ['above', 'below', 'right', 'left'], layout: 'radio', direction: 'horizontal' },
      description: 'Move it if it overlaps another country’s label.',
    }),
    // exact pin / label positions kept from the original hand-made map
    defineField({ name: 'pinX', type: 'number', hidden: true }),
    defineField({ name: 'pinY', type: 'number', hidden: true }),
    defineField({ name: 'labelNudge', type: 'number', hidden: true }),
  ],
  orderings: [{ title: 'Position', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'country', label: 'label', code: 'code' }, prepare: ({ title, label, code }) => ({ title: label || title, subtitle: code }) },
});
