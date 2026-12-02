import { Link } from 'react-router'

function NotFound () {
  return (
    <div className='flex flex-col items-center text-center gap-5 py-24 px-4'>
      <p className='font-display text-8xl'>404</p>
      <h2 className='text-2xl font-semibold'>Acá no hay nada</h2>
      <p className='opacity-70'>La página o el producto que buscás no existe.</p>
      <Link to='/' className='btn btn-primary uppercase tracking-wide'>Volver a la tienda</Link>
    </div>
  )
}

export default NotFound
