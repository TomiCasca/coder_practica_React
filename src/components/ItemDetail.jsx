import { useState, useRef } from 'react'
import { Link } from 'react-router'
import { useCart } from '../hooks/useCart'
import { getCategoryLabel } from '../data/categories'
import { formatPrice } from '../utils/format'
import ItemCount from './ItemCount'

function ItemDetail ({ item }) {
  const { addItem, isInCart, cart } = useCart()
  const [toast, setToast] = useState(null)
  const timeoutRef = useRef(null)

  const inCartQty = isInCart(item.id)
    ? cart.find(prod => prod.id === item.id).quantity
    : 0
  const available = item.stock - inCartQty

  const handleAdd = (quantity) => {
    addItem(item, quantity)

    setToast(`Agregaste ${quantity} ${quantity === 1 ? 'unidad' : 'unidades'} de ${item.title}`)
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setToast(null), 2500)
  }

  return (
    <div className='max-w-7xl mx-auto px-4 lg:px-10 mt-8'>
      <div className='breadcrumbs text-sm mb-4'>
        <ul>
          <li><Link to='/'>Inicio</Link></li>
          <li><Link to={`/category/${item.category}`}>{getCategoryLabel(item.category)}</Link></li>
          <li className='opacity-70'>{item.title}</li>
        </ul>
      </div>

      <div className='grid md:grid-cols-2 gap-10'>
        <div className='aspect-[4/5] bg-base-300 overflow-hidden'>
          <img src={item.image} alt={item.title} className='w-full h-full object-cover' />
        </div>

        <div className='flex flex-col gap-6 md:sticky md:top-32 self-start'>
          <div>
            <p className='text-sm uppercase tracking-[0.3em] opacity-60'>{getCategoryLabel(item.category)}</p>
            <h1 className='font-display text-3xl md:text-4xl uppercase leading-tight mt-1'>{item.title}</h1>
            <p className='opacity-70 mt-1'>Color: {item.color}</p>
          </div>

          <p className='text-2xl font-semibold'>{formatPrice(item.price)}</p>
          <p className='opacity-80 leading-relaxed'>{item.description}</p>

          <p className='text-sm opacity-70'>Talles disponibles: {item.sizes.join(' · ')}</p>

          <ItemCount stock={available} onAdd={handleAdd} />

          <div className='text-sm opacity-70 flex flex-col gap-1'>
            {available > 0 && available <= 5 && <p className='text-error font-semibold opacity-100'>¡Quedan solo {available}!</p>}
            {inCartQty > 0 && (
              <p>
                Ya tenés {inCartQty} en el carrito · <Link to='/cart' className='link font-semibold'>Ver carrito</Link>
              </p>
            )}
            <p>Envío gratis desde $150.000 · Cambios dentro de los 30 días</p>
          </div>
        </div>
      </div>

      {toast && (
        <div className='toast toast-end z-50'>
          <div className='alert alert-success'>
            <span>{toast}</span>
            <Link to='/cart' className='btn btn-sm'>Ver carrito</Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default ItemDetail
