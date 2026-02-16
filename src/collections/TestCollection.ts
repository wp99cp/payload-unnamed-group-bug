import type { CollectionConfig } from 'payload'

export const TestCollection: CollectionConfig = {
  slug: 'test-collection',
  fields: [
    {
      type: 'text',
      name: 'textFieldRoot',
    },
    {
      type: 'text',
      name: 'textFieldRootLocalized',
      localized: true,
    },
    {
      type: 'group',
      fields: [
        {
          type: 'text',
          name: 'textFieldNested',
        },
        {
          type: 'text',
          name: 'textFieldNestedLocalized',
          localized: true,
        },
      ],
    },
  ],
  versions: {
    maxPerDoc: 100,
    drafts: {
      localizeStatus: true,
      autosave: {
        interval: 1000,
      },
    },
  },
}
