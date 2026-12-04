import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { projectId, dataset } from './env';
import { schemaTypes } from './schemas';

const SINGLETONS = ['aboutPage', 'siteSettings'];

export default defineConfig({
  name: 'nutranovel',
  title: 'Nutranovel Website',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: S => S.list().title('Website').items([
        S.documentTypeListItem('product').title('Products (Solutions)').child(S.documentTypeList('product').title('Products (Solutions)').defaultOrdering([{ field: 'order', direction: 'asc' }])),
        S.documentTypeListItem('post').title('Blog posts'),
        S.documentTypeListItem('publication').title('Scientific publications').child(S.documentTypeList('publication').title('Scientific publications').defaultOrdering([{ field: 'year', direction: 'desc' }, { field: 'order', direction: 'asc' }])),
        S.documentTypeListItem('poster').title('Posters').child(S.documentTypeList('poster').title('Posters').defaultOrdering([{ field: 'order', direction: 'asc' }])),
        S.documentTypeListItem('distributionCountry').title('Distribution countries').child(S.documentTypeList('distributionCountry').title('Distribution countries').defaultOrdering([{ field: 'order', direction: 'asc' }])),
        S.divider(),
        S.listItem().title('About Us page').id('aboutPage')
          .child(S.document().schemaType('aboutPage').documentId('aboutPage').title('About Us page')),
        S.listItem().title('Contact details').id('siteSettings')
          .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Contact details')),
      ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // the About Us page and contact details are single documents: no "create new" / duplicate / delete for them
    templates: t => t.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (prev, { schemaType }) =>
      SINGLETONS.includes(schemaType) ? prev.filter(({ action }) => ['publish', 'discardChanges', 'restore'].includes(action)) : prev,
  },
});
