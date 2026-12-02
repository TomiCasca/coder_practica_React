import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

function UserMenu () {
  const { user, checking, logout } = useAuth()

  if (checking) return <span className='loading loading-spinner loading-sm mx-3' />

  if (!user) {
    return (
      <Link to='/login' className='btn btn-ghost btn-sm uppercase tracking-wide'>
        Ingresar
      </Link>
    )
  }

  const firstName = (user.displayName || user.email).split(' ')[0]

  return (
    <div className='dropdown dropdown-end'>
      <div tabIndex={0} role='button' className='btn btn-ghost btn-sm normal-case'>
        <span className='hidden sm:inline'>Hola, {firstName}</span>
        <span className='sm:hidden' aria-label='Mi cuenta'>
          <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
          </svg>
        </span>
      </div>
      <ul tabIndex={-1} className='menu dropdown-content bg-base-100 border border-base-300 z-40 mt-3 w-56 p-2 shadow-lg'>
        <li className='menu-title truncate'>{user.email}</li>
        <li><button onClick={logout}>Cerrar sesión</button></li>
      </ul>
    </div>
  )
}

export default UserMenu
