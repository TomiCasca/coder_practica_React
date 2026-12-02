import { Link } from 'react-router'
import { useCart } from '../hooks/useCart'

function CartWidget () {
  const { totalQuantity } = useCart()

  return (
    <Link to='/cart' className='btn btn-ghost btn-square' aria-label={`Carrito, ${totalQuantity} productos`}>
      <div className='indicator'>
        <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
        </svg>
        {totalQuantity > 0 && (
          <span className='badge badge-xs badge-accent indicator-item font-bold'>
            {totalQuantity}
          </span>
        )}
      </div>
    </Link>
  )
}

export default CartWidget
