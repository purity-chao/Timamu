export default {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Service Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'icon',
      title: 'Icon Name',
      type: 'string',
      description: 'Lucide React icon name (e.g., Heart, Shield, Briefcase, Baby)'
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Therapy', value: 'therapy' },
          { title: 'Counseling', value: 'counseling' },
          { title: 'Assessment', value: 'assessment' },
          { title: 'Consultation', value: 'consultation' }
        ]
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'duration',
      title: 'Session Duration',
      type: 'string',
      description: 'e.g., "60 minutes", "90 minutes"'
    },
    {
      name: 'price',
      title: 'Price',
      type: 'string',
      description: 'e.g., "KES 3,000 per session"'
    },
    {
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false
    },
    {
      name: 'image',
      title: 'Service Image',
      type: 'image',
      options: {
        hotspot: true
      }
    }
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'image'
    },
    prepare(selection) {
      const { title, category, media } = selection
      return {
        title: `${title} (${category})`,
        media
      }
    }
  }
}
