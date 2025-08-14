export default {
  name: 'siteInfo',
  title: 'Site Info',
  type: 'document',
  fields: [
    { name: 'businessName', title: 'Business name', type: 'string' },
    { name: 'city', title: 'City', type: 'string' },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'whatsapp', title: 'WhatsApp', type: 'string' },
    { name: 'email', title: 'Email', type: 'string' },
    { name: 'address', title: 'Address', type: 'text' },
    { name: 'deliveries', title: 'Deliveries (notes)', type: 'text' }
  ]
}
