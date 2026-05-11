export default {
  name: 'course',
  title: 'Course',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Course Title',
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
      name: 'type',
      title: 'Course Type',
      type: 'string',
      options: {
        list: [
          { title: 'Certificate', value: 'certificate' },
          { title: 'Diploma', value: 'diploma' }
        ]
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
      name: 'duration',
      title: 'Duration',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'entryRequirements',
      title: 'Entry Requirements',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'studyModes',
      title: 'Study Modes',
      type: 'array',
      of: [{ type: 'string' }],
      validation: Rule => Rule.required().min(1)
    },
    {
      name: 'fees',
      title: 'Fee Structure',
      type: 'object',
      fields: [
        {
          name: 'tuition',
          title: 'Tuition Fees',
          type: 'number',
          validation: Rule => Rule.required()
        },
        {
          name: 'registration',
          title: 'Registration Fee',
          type: 'number'
        },
        {
          name: 'adminCharges',
          title: 'Admin Charges',
          type: 'number'
        },
        {
          name: 'examFees',
          title: 'Exam Fees',
          type: 'number'
        },
        {
          name: 'practicum',
          title: 'Practicum Supervision',
          type: 'number'
        },
        {
          name: 'totalPerPeriod',
          title: 'Total Per Period',
          type: 'number',
          validation: Rule => Rule.required()
        },
        {
          name: 'periodType',
          title: 'Period Type',
          type: 'string',
          options: {
            list: [
              { title: 'Per Quarter', value: 'quarter' },
              { title: 'Per Semester', value: 'semester' }
            ]
          }
        }
      ],
      validation: Rule => Rule.required()
    },
    {
      name: 'accreditation',
      title: 'Accreditation',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Accreditation Name',
              type: 'string'
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text'
            }
          ]
        }
      ]
    },
    {
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true
    },
    {
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true
      }
    }
  ],
  preview: {
    select: {
      title: 'title',
      type: 'type',
      media: 'featuredImage'
    },
    prepare(selection) {
      const { title, type, media } = selection
      return {
        title: `${title} (${type})`,
        media
      }
    }
  }
}
