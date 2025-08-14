export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 } },
    { name: 'category', title: 'Category', type: 'string', options: { list: [
      { title: 'Millets', value: 'Millets' },
      { title: 'Oils', value: 'Oils' },
      { title: 'Millet Seeds', value: 'Millet Seeds' },
      { title: 'Millet Flours', value: 'Millet Flours' },
      { title: 'Sweeteners', value: 'Sweeteners' },
      { title: 'Houseware', value: 'Houseware' }
    ] } },
    { name: 'price', title: 'Price (text)', type: 'string' },
    { name: 'price_unit', title: 'Price unit', type: 'string' },
    { name: 'shortDescription', title: 'Short description', type: 'text' },
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    { name: 'shipping_available', title: 'Shipping available', type: 'boolean' }
  ]
}
