import { Link } from 'react-router'
import { categories } from '../data/categories'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=1400&q=80&auto=format&fit=crop'
const MARQUEE = 'NUEVA TEMPORADA · HEAVYWEIGHT · OVERSIZE · STREETWEAR UNISEX · '

function Hero () {
  return (
    <section>
      <div className='grid lg:grid-cols-2 min-h-[70vh]'>
        <div className='flex flex-col justify-center px-6 lg:px-16 py-16 gap-6'>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] opacity-60'>Drop 01 · Invierno</p>
          <h1 className='font-display text-5xl md:text-7xl leading-[0.95] uppercase'>
            Hecho para<br />la <span className='bg-accent px-2'>calle</span>
          </h1>
          <p className='max-w-md opacity-75'>
            Hoodies de 400 g, remeras oversize, cargos y camperas. Básicos pesados y piezas de temporada,
            todo unisex.
          </p>
          <div className='flex flex-wrap gap-3'>
            <a href='#catalogo' className='btn btn-primary btn-lg uppercase tracking-wide'>Ver colección</a>
            <Link to='/category/buzos' className='btn btn-outline btn-lg uppercase tracking-wide'>Hoodies</Link>
          </div>
        </div>
        <div className='relative min-h-80 bg-base-300'>
          <img src={HERO_IMAGE} alt='Modelo con hoodie de Puru STWD' className='absolute inset-0 w-full h-full object-cover' />
        </div>
      </div>

      <div className='bg-primary text-primary-content overflow-hidden py-3'>
        <div className='flex w-max animate-marquee font-display text-lg tracking-wide whitespace-nowrap'>
          <span>{MARQUEE.repeat(4)}</span>
          <span>{MARQUEE.repeat(4)}</span>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 lg:px-10 mt-14'>
        <h2 className='font-display text-2xl uppercase mb-5'>Comprá por categoría</h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3'>
          {categories.map(cat => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className='border border-base-content px-4 py-6 text-center font-semibold uppercase tracking-wide hover:bg-primary hover:text-primary-content transition-colors'
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
