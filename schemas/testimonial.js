export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string' },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'quote', title: 'Quote', type: 'text' },
    { name: 'avatar', title: 'Avatar', type: 'image', options: { hotspot: true } }
  ]
}
