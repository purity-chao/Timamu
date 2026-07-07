export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Site Title',
      type: 'string',
      initialValue: 'Timamu Training & Counseling Centre'
    },
    {
      name: 'description',
      title: 'Site Description',
      type: 'text',
      initialValue: 'Where Healing Meets Professional Growth'
    },
    {
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      initialValue: 'timamutrainingcounselingcentre@gmail.com'
    },
    {
      name: 'adminEmail',
      title: 'Admin Email (for notifications)',
      type: 'string',
      initialValue: 'lawrianmseri.m@gmail.com'
    },
    {
      name: 'phoneNumbers',
      title: 'Phone Numbers',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: [
        '0722 684 733',
        '0733 883 898',
        '0726 644 582'
      ]
    },
    {
      name: 'address',
      title: 'Address',
      type: 'text'
    },
    {
      name: 'socialLinks',
      title: 'Social Links',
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
                  { title: 'Twitter', value: 'twitter' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Instagram', value: 'instagram' }
                ]
              }
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url'
            }
          ]
        }
      ]
    },
    {
      name: 'bankDetails',
      title: 'Bank Details',
      type: 'object',
      fields: [
        {
          name: 'bankName',
          title: 'Bank Name',
          type: 'string',
          initialValue: 'KCB Bank'
        },
        {
          name: 'accountNumber',
          title: 'Account Number',
          type: 'string',
          initialValue: '1313922129'
        },
        {
          name: 'accountName',
          title: 'Account Name',
          type: 'string',
          initialValue: 'Timamu Training Centre'
        },
        {
          name: 'mpesaPaybill',
          title: 'M-Pesa Pay Bill Number',
          type: 'string',
          initialValue: '522522'
        },
        {
          name: 'mpesaAccount',
          title: 'M-Pesa Account Number',
          type: 'string',
          initialValue: '7553460'
        }
      ]
    }
  ]
}

