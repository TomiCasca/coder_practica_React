import { Link } from 'react-router'
import { categories } from '../data/categories'

function Footer () {
  return (
    <footer className='bg-neutral text-neutral-content mt-20'>
      <div className='max-w-7xl mx-auto px-4 lg:px-10 py-12 grid gap-10 md:grid-cols-3'>
        <div>
          <p className='font-display text-2xl'>
            PURU<span className='bg-accent text-accent-content px-1 ml-1'>STWD</span>
          </p>
          <p className='mt-3 text-sm opacity-70 max-w-xs'>
            Streetwear unisex pensado para la calle. Básicos pesados, gráficas y piezas de temporada.
          </p>
        </div>
        <div>
          <p className='font-semibold uppercase text-sm tracking-wide mb-3'>Tienda</p>
          <ul className='space-y-2 text-sm opacity-80'>
            {categories.map(cat => (
              <li key={cat.slug}>
                <Link to={`/category/${cat.slug}`} className='link link-hover'>{cat.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className='font-semibold uppercase text-sm tracking-wide mb-3'>Ayuda</p>
          <ul className='space-y-2 text-sm opacity-80'>
            <li>Envíos a todo el país</li>
            <li>Cambios dentro de los 30 días</li>
            <li>3 cuotas sin interés</li>
          </ul>
        </div>
      </div>
      <div className='border-t border-white/10 text-center text-xs opacity-60 py-4 px-4'>
        Puru STWD · Proyecto final del curso de React de Coderhouse · Fotos de Unsplash
      </div>
    </footer>
  )
}

export default Footer
