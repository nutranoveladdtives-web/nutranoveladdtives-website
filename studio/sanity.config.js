import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { projectId, dataset } from './env';
import { schemaTypes } from './schemas';

const SINGLETONS = ['aboutPage'];

export default defineConfig({
  name: 'nutranovel',
  title: 'Nutranovel Website',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: S => S.list().title('Website').items([
        S.listItem().title('About Us page').id('aboutPage')
          .child(S.document().schemaType('aboutPage').documentId('aboutPage').title('About Us page')),
        S.divider(),
        S.documentTypeListItem('post').title('Blog posts'),
      ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // the About Us page is a single document: no "create new" / duplicate / delete for it
    templates: t => t.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (prev, { schemaType }) =>
      SINGLETONS.includes(schemaType) ? prev.filter(({ action }) => ['publish', 'discardChanges', 'restore'].includes(action)) : prev,
  },
});
