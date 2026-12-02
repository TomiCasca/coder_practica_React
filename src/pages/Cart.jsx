import { Link } from 'react-router'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/format'

const FREE_SHIPPING = 150000

function Cart () {
  const { cart, removeItem, updateQuantity, clear, totalPrice, totalQuantity } = useCart()

  // Carrito vacío
  if (cart.length === 0) {
    return (
      <div className='flex flex-col items-center gap-4 py-24 px-4 text-center'>
        <h1 className='font-display text-3xl uppercase'>Tu carrito está vacío</h1>
        <p className='opacity-70'>Todavía no agregaste productos.</p>
        <Link to='/' className='btn btn-primary uppercase tracking-wide'>Ver productos</Link>
      </div>
    )
  }

  const missingForFreeShipping = FREE_SHIPPING - totalPrice

  return (
    <div className='max-w-7xl mx-auto px-4 lg:px-10 mt-8'>
      <h1 className='font-display text-3xl md:text-4xl uppercase mb-8'>Tu carrito</h1>

      <div className='grid lg:grid-cols-[1fr_360px] gap-10 items-start'>
        <ul className='divide-y divide-base-300 border-y border-base-300'>
          {cart.map(line => (
              <li key={line.id} className='flex gap-4 py-5'>
                <Link to={`/item/${line.id}`} className='w-24 sm:w-28 shrink-0 aspect-[4/5] bg-base-300 overflow-hidden'>
                  <img src={line.image} alt={line.title} className='w-full h-full object-cover' />
                </Link>

                <div className='flex-1 flex flex-col gap-2'>
                  <div className='flex justify-between gap-3'>
                    <div>
                      <Link to={`/item/${line.id}`} className='font-semibold hover:underline underline-offset-4'>
                        {line.title}
                      </Link>
                      <p className='text-sm opacity-70'>Precio unitario: {formatPrice(line.price)}</p>
                    </div>
                    <button
                      className='btn btn-ghost btn-sm btn-square'
                      onClick={() => removeItem(line.id)}
                      aria-label={`Eliminar ${line.title}`}
                    >
                      ✕
                    </button>
                  </div>

                  <div className='flex items-end justify-between mt-auto'>
                    <div className='join border border-base-content'>
                      <button
                        className='btn btn-ghost btn-sm join-item'
                        onClick={() => updateQuantity(line.id, line.quantity - 1)}
                        disabled={line.quantity <= 1}
                        aria-label='Restar uno'
                      >
                        −
                      </button>
                      <span className='join-item w-9 flex items-center justify-center text-sm font-semibold'>{line.quantity}</span>
                      <button
                        className='btn btn-ghost btn-sm join-item'
                        onClick={() => updateQuantity(line.id, line.quantity + 1)}
                        disabled={line.quantity >= line.stock}
                        aria-label='Sumar uno'
                      >
                        +
                      </button>
                    </div>
                    <p className='font-semibold'>Subtotal: {formatPrice(line.price * line.quantity)}</p>
                  </div>
                </div>
              </li>
          ))}
        </ul>

        <aside className='bg-base-200 p-6 flex flex-col gap-4 lg:sticky lg:top-32'>
          <h2 className='font-semibold uppercase tracking-wide'>Resumen</h2>
          <div className='flex justify-between text-sm'>
            <span>Productos ({totalQuantity})</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className='flex justify-between text-sm'>
            <span>Envío</span>
            <span>{missingForFreeShipping <= 0 ? 'Gratis' : 'A calcular'}</span>
          </div>
          {missingForFreeShipping > 0 && (
            <p className='text-xs bg-accent text-accent-content px-3 py-2'>
              Te faltan {formatPrice(missingForFreeShipping)} para el envío gratis
            </p>
          )}
          <div className='flex justify-between text-xl font-semibold border-t border-base-300 pt-4'>
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <Link to='/checkout' className='btn btn-primary btn-lg uppercase tracking-wide'>
            Finalizar compra
          </Link>
          <button className='btn btn-ghost btn-sm' onClick={clear}>Vaciar carrito</button>
          <Link to='/' className='link link-hover text-sm text-center'>← Seguir comprando</Link>
        </aside>
      </div>
    </div>
  )
}

export default Cart
