import { Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthForm from '../components/AuthForm'

function Login () {
  const { user, checking } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  // Si venía de otra página (por ejemplo el checkout), vuelve ahí
  const redirectTo = location.state?.from ?? '/'

  if (checking) {
    return <div className='flex justify-center py-24'><span className='loading loading-spinner loading-lg' /></div>
  }

  if (user) return <Navigate to={redirectTo} replace />

  return (
    <div className='flex flex-col items-center gap-6 px-4 py-16'>
      <h1 className='font-display text-3xl uppercase text-center'>Tu cuenta</h1>
      <AuthForm
        key={location.pathname}
        initialMode={location.pathname === '/register' ? 'register' : 'login'}
        onSuccess={() => navigate(redirectTo, { replace: true })}
      />
    </div>
  )
}

export default Login
