import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProducts } from '../services/products'
import { getCategoryLabel } from '../data/categories'
import ItemList from './ItemList'
import ItemListSkeleton from './ItemListSkeleton'
import ErrorMessage from './ErrorMessage'
import Hero from './Hero'

const sorters = {
  relevance: () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price
}

function ItemListContainer () {
  const { category } = useParams()
  const [attempt, setAttempt] = useState(0)
  const [sort, setSort] = useState('relevance')

  // Clave de la búsqueda actual: si cambia la categoría o reintentamos, cambia
  const currentKey = `${category ?? 'all'}-${attempt}`

  // Guardamos el resultado junto con la clave a la que pertenece
  const [result, setResult] = useState({ key: null, items: [], error: null })
  const loading = result.key !== currentKey

  useEffect(() => {
    let ignore = false

    getProducts(category)
      .then(items => { if (!ignore) setResult({ key: currentKey, items, error: null }) })
      .catch(() => {
        if (!ignore) setResult({ key: currentKey, items: [], error: 'No pudimos cargar los productos. Revisá tu conexión.' })
      })

    // Si el usuario cambia de categoría antes de que llegue la respuesta, la ignoramos
    return () => { ignore = true }
  }, [category, currentKey])

  const sortedItems = [...result.items].sort(sorters[sort])

  return (
    <>
      {!category && <Hero />}

      <section id='catalogo' className='max-w-7xl mx-auto px-4 lg:px-10 mt-14 scroll-mt-28'>
        <div className='flex flex-wrap items-end justify-between gap-4 mb-8'>
          <div>
            <p className='text-sm uppercase tracking-[0.3em] opacity-60'>Colección</p>
            <h1 className='font-display text-3xl md:text-4xl uppercase'>
              {category ? getCategoryLabel(category) : 'Todos los productos'}
            </h1>
          </div>
          {!loading && !result.error && (
            <label className='flex items-center gap-2 text-sm'>
              <span className='opacity-70'>Ordenar por</span>
              <select className='select select-sm w-44' value={sort} onChange={e => setSort(e.target.value)}>
                <option value='relevance'>Destacados</option>
                <option value='price-asc'>Menor precio</option>
                <option value='price-desc'>Mayor precio</option>
              </select>
            </label>
          )}
        </div>

        {loading && <ItemListSkeleton />}
        {!loading && result.error && (
          <ErrorMessage message={result.error} onRetry={() => setAttempt(a => a + 1)} />
        )}
        {!loading && !result.error && <ItemList items={sortedItems} />}
      </section>
    </>
  )
}

export default ItemListContainer
