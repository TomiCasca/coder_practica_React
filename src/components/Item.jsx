import { Link } from 'react-router'
import { formatPrice } from '../utils/format'

function Item ({ item }) {
  const soldOut = item.stock === 0
  const lowStock = !soldOut && item.stock <= 5

  return (
    <Link to={`/item/${item.id}`} className='group flex flex-col gap-3'>
      <div className='relative aspect-[4/5] overflow-hidden bg-base-300'>
        <img
          src={item.image}
          alt={item.title}
          loading='lazy'
          className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
        />
        <div className='absolute top-2 left-2 flex flex-col gap-1'>
          {item.featured && <span className='badge badge-accent badge-sm font-semibold uppercase'>Destacado</span>}
          {lowStock && <span className='badge badge-neutral badge-sm uppercase'>Últimas unidades</span>}
          {soldOut && <span className='badge badge-error badge-sm uppercase'>Agotado</span>}
        </div>
      </div>
      <div>
        <h3 className='font-semibold leading-tight group-hover:underline underline-offset-4'>{item.title}</h3>
        <p className='text-sm opacity-60'>{item.color}</p>
        <p className='font-semibold mt-1'>{formatPrice(item.price)}</p>
      </div>
    </Link>
  )
}

export default Item
