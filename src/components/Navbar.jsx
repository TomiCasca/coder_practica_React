import { Link, NavLink } from 'react-router'
import { categories } from '../data/categories'
import CartWidget from './CartWidget'
import UserMenu from './UserMenu'

const linkClass = ({ isActive }) =>
  `text-sm font-semibold uppercase tracking-wide hover:underline underline-offset-4 ${isActive ? 'underline' : ''}`

function Navbar () {
  return (
    <header className='sticky top-0 z-30'>
      <div className='bg-primary text-primary-content text-xs text-center py-2 px-4 tracking-wide'>
        Envío gratis en compras desde $150.000 · 3 cuotas sin interés
      </div>

      <nav className='navbar bg-base-100/95 backdrop-blur border-b border-base-300 px-4 lg:px-10'>
        <div className='navbar-start gap-2'>
          {/* Menú mobile */}
          <div className='dropdown lg:hidden'>
            <div tabIndex={0} role='button' className='btn btn-ghost btn-square' aria-label='Abrir menú'>
              <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
              </svg>
            </div>
            <ul tabIndex={-1} className='menu dropdown-content bg-base-100 border border-base-300 z-40 mt-3 w-56 p-2 shadow-lg'>
              <li><NavLink to='/' end>Todo</NavLink></li>
              {categories.map(cat => (
                <li key={cat.slug}>
                  <NavLink to={`/category/${cat.slug}`}>{cat.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>

          <Link to='/' className='font-display text-xl lg:text-2xl tracking-tight'>
            PURU<span className='bg-accent px-1 ml-1'>STWD</span>
          </Link>
        </div>

        <div className='navbar-center hidden lg:flex gap-6'>
          <NavLink to='/' end className={linkClass}>Todo</NavLink>
          {categories.map(cat => (
            <NavLink key={cat.slug} to={`/category/${cat.slug}`} className={linkClass}>
              {cat.label}
            </NavLink>
          ))}
        </div>

        <div className='navbar-end gap-1'>
          <UserMenu />
          <CartWidget />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
