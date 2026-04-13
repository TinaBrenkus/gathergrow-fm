// Schema: Navigation
// Client can add/remove/reorder menu items

export default {
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    {
      name: 'mainNav',
      title: 'Main Navigation',
      type: 'array',
      description: 'Links shown in the header navigation bar',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'href', title: 'Link URL', type: 'string', description: 'e.g., /about or https://...' },
            {
              name: 'children',
              title: 'Dropdown Items (optional)',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'label', title: 'Label', type: 'string' },
                    { name: 'href', title: 'Link URL', type: 'string' },
                  ],
                },
              ],
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'href' },
          },
        },
      ],
    },
    {
      name: 'footerNav',
      title: 'Footer Links',
      type: 'array',
      description: 'Links shown in the footer',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'href', title: 'Link URL', type: 'string' },
          ],
          preview: {
            select: { title: 'label', subtitle: 'href' },
          },
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return { title: 'Site Navigation' }
    },
  },
}
