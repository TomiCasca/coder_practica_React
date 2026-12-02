import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getAuthErrorMessage } from '../utils/authErrors'

const emptyForm = { name: '', email: '', password: '', confirm: '' }

/**
 * Formulario de acceso con dos modos: iniciar sesión y crear cuenta.
 * Se usa en la página /login y dentro del checkout.
 */
function AuthForm ({ initialMode = 'login', onSuccess }) {
  const { login, register } = useAuth()
  const [mode, setMode] = useState(initialMode)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const isRegister = mode === 'register'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const switchMode = (newMode) => {
    setMode(newMode)
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (isRegister && form.name.trim().length < 2) return setError('Ingresá tu nombre.')
    if (isRegister && form.password !== form.confirm) return setError('Las contraseñas no coinciden.')

    setSubmitting(true)
    try {
      if (isRegister) {
        await register({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      } else {
        await login({ email: form.email.trim(), password: form.password })
      }
      onSuccess?.()
    } catch (err) {
      setError(getAuthErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <div className='w-full max-w-md bg-base-200 p-6 sm:p-8'>
      <div role='tablist' className='tabs tabs-border mb-6'>
        <button role='tab' className={`tab flex-1 ${!isRegister ? 'tab-active font-semibold' : ''}`} onClick={() => switchMode('login')}>
          Iniciar sesión
        </button>
        <button role='tab' className={`tab flex-1 ${isRegister ? 'tab-active font-semibold' : ''}`} onClick={() => switchMode('register')}>
          Crear cuenta
        </button>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
        {isRegister && (
          <label className='flex flex-col gap-1'>
            <span className='text-sm font-semibold'>Nombre y apellido</span>
            <input name='name' className='input w-full' value={form.name} onChange={handleChange} autoComplete='name' required />
          </label>
        )}
        <label className='flex flex-col gap-1'>
          <span className='text-sm font-semibold'>Email</span>
          <input name='email' type='email' className='input w-full' value={form.email} onChange={handleChange} autoComplete='email' required />
        </label>
        <label className='flex flex-col gap-1'>
          <span className='text-sm font-semibold'>Contraseña</span>
          <input
            name='password'
            type='password'
            className='input w-full'
            value={form.password}
            onChange={handleChange}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={6}
            required
          />
        </label>
        {isRegister && (
          <label className='flex flex-col gap-1'>
            <span className='text-sm font-semibold'>Repetí la contraseña</span>
            <input name='confirm' type='password' className='input w-full' value={form.confirm} onChange={handleChange} autoComplete='new-password' required />
          </label>
        )}

        {error && <div role='alert' className='alert alert-error text-sm'>{error}</div>}

        <button type='submit' className='btn btn-primary uppercase tracking-wide mt-2' disabled={submitting}>
          {submitting && <span className='loading loading-spinner loading-sm' />}
          {isRegister ? 'Crear cuenta' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}

export default AuthForm
