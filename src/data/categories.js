export const categories = [
  { slug: 'remeras', label: 'Remeras' },
  { slug: 'buzos', label: 'Buzos' },
  { slug: 'camperas', label: 'Camperas' },
  { slug: 'pantalones', label: 'Pantalones' },
  { slug: 'zapatillas', label: 'Zapatillas' },
  { slug: 'accesorios', label: 'Accesorios' }
]

export const getCategoryLabel = (slug) =>
  categories.find(cat => cat.slug === slug)?.label ?? slug
