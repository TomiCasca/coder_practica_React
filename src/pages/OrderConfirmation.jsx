import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getOrderById } from '../services/orders'
import { formatPrice } from '../utils/format'

function OrderConfirmation () {
  const { orderId } = useParams()
  const [result, setResult] = useState({ id: null, order: null, error: false })
  const loading = result.id !== orderId

  useEffect(() => {
    let ignore = false
    getOrderById(orderId)
      .then(order => { if (!ignore) setResult({ id: orderId, order, error: false }) })
      // Si no se puede leer el detalle (por ejemplo, otra cuenta), igual mostramos el ID
      .catch(() => { if (!ignore) setResult({ id: orderId, order: null, error: true }) })
    return () => { ignore = true }
  }, [orderId])

  const { order } = result

  return (
    <div className='max-w-2xl mx-auto px-4 py-16 flex flex-col items-center text-center gap-6'>
      <div className='w-16 h-16 bg-accent flex items-center justify-center text-3xl font-bold'>✓</div>
      <h1 className='font-display text-3xl md:text-4xl uppercase'>¡Gracias por tu compra!</h1>
      <p className='opacity-75'>Registramos tu pedido. Guardá este código para hacer el seguimiento:</p>

      <div className='bg-base-200 px-6 py-4 w-full'>
        <p className='text-xs uppercase tracking-[0.3em] opacity-60'>ID de la orden</p>
        <p className='font-mono text-lg md:text-xl font-semibold break-all select-all'>{orderId}</p>
      </div>

      {loading && <span className='loading loading-spinner' />}

      {!loading && order && (
        <div className='w-full text-left border border-base-300 p-5'>
          <p className='font-semibold mb-3'>Resumen</p>
          <ul className='flex flex-col gap-2 text-sm'>
            {order.items.map(item => (
              <li key={item.id} className='flex justify-between gap-3'>
                <span>{item.title} · x{item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className='flex justify-between font-semibold border-t border-base-300 mt-3 pt-3'>
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
          <p className='text-sm opacity-70 mt-3'>
            Envío a: {order.buyer.address}, {order.buyer.city}
          </p>
        </div>
      )}

      <Link to='/' className='btn btn-primary uppercase tracking-wide'>Seguir comprando</Link>
    </div>
  )
}

export default OrderConfirmation
