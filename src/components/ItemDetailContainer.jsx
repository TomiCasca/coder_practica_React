import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProductById } from '../services/products'
import ItemDetail from './ItemDetail'
import ItemDetailSkeleton from './ItemDetailSkeleton'
import ErrorMessage from './ErrorMessage'
import NotFound from './NotFound'

function ItemDetailContainer () {
  const { id } = useParams()
  const [attempt, setAttempt] = useState(0)
  const currentKey = `${id}-${attempt}`

  const [result, setResult] = useState({ key: null, item: null, error: null })
  const loading = result.key !== currentKey

  useEffect(() => {
    let ignore = false

    getProductById(id)
      .then(item => { if (!ignore) setResult({ key: currentKey, item, error: null }) })
      .catch(() => {
        if (!ignore) setResult({ key: currentKey, item: null, error: 'No pudimos cargar el producto.' })
      })

    return () => { ignore = true }
  }, [id, currentKey])

  if (loading) return <ItemDetailSkeleton />
  if (result.error) return <ErrorMessage message={result.error} onRetry={() => setAttempt(a => a + 1)} />
  if (!result.item) return <NotFound />

  // key={id}: si navegás a otro producto, el detalle arranca de cero (talle, contador, aviso)
  return <ItemDetail key={result.item.id} item={result.item} />
}

export default ItemDetailContainer
