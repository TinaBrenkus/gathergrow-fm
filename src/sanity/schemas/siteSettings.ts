// Schema: Site Settings
// Client can edit business info, contact details, social links, and footer text
// This is a singleton — only one document of this type exists

export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'siteName',
      title: 'Site / Business Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'A short description of the business',
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      description: 'Upload your logo (PNG with transparent background, cropped tight)',
    },
    {
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
    },
    {
      name: 'contactPhone',
      title: 'Contact Phone',
      type: 'string',
    },
    {
      name: 'address',
      title: 'Business Address',
      type: 'text',
      rows: 3,
    },
    {
      name: 'hours',
      title: 'Hours of Operation',
      type: 'text',
      rows: 4,
      description: 'e.g., Mon-Fri: 9am-5pm, Sat: 10am-2pm',
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'Twitter / X', value: 'twitter' },
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'TikTok', value: 'tiktok' },
                ],
              },
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
            },
          ],
          preview: {
            select: { title: 'platform', subtitle: 'url' },
          },
        },
      ],
    },
    {
      name: 'footerText',
      title: 'Footer Text',
      type: 'string',
      description: 'Copyright or disclaimer text for the footer',
    },
    {
      name: 'primaryColor',
      title: 'Primary Brand Color',
      type: 'string',
      description: 'Hex color code, e.g., #4A5E35',
    },
    {
      name: 'accentColor',
      title: 'Accent Color',
      type: 'string',
      description: 'Hex color code for buttons and highlights, e.g., #C4622D',
    },
  ],
  preview: {
    select: { title: 'siteName', media: 'logo' },
  },
}
