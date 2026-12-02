import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { createOrder } from '../services/orders'
import { formatPrice } from '../utils/format'
import AuthForm from '../components/AuthForm'

function OrderSummary ({ cart, totalPrice }) {
  return (
    <aside className='bg-base-200 p-6 flex flex-col gap-4 lg:sticky lg:top-32'>
      <h2 className='font-semibold uppercase tracking-wide'>Tu pedido</h2>
      <ul className='flex flex-col gap-3'>
        {cart.map(line => (
          <li key={line.id} className='flex gap-3 items-center'>
            <img src={line.image} alt={line.title} className='w-14 aspect-[4/5] object-cover bg-base-300' />
            <div className='flex-1 text-sm'>
              <p className='font-semibold leading-tight'>{line.title}</p>
              <p className='opacity-70'>Cantidad: {line.quantity}</p>
            </div>
            <span className='text-sm font-semibold'>{formatPrice(line.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className='flex justify-between text-xl font-semibold border-t border-base-300 pt-4'>
        <span>Total</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>
    </aside>
  )
}

function CheckoutForm ({ user, onSubmit, submitting, error }) {
  const [form, setForm] = useState({
    name: user.displayName ?? '',
    phone: '',
    address: '',
    city: ''
  })
  const [touched, setTouched] = useState(false)

  const errors = {
    name: form.name.trim().length < 3 ? 'Ingresá tu nombre completo.' : null,
    phone: !/^[0-9+\s-]{8,}$/.test(form.phone.trim()) ? 'Ingresá un teléfono válido (solo números).' : null,
    address: form.address.trim().length < 5 ? 'Ingresá la dirección de entrega.' : null,
    city: form.city.trim().length < 2 ? 'Ingresá la ciudad.' : null
  }
  const isValid = Object.values(errors).every(e => !e)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched(true)
    if (!isValid) return
    onSubmit({
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim()
    })
  }

  const field = (name, label, props = {}) => (
    <label className='flex flex-col gap-1'>
      <span className='text-sm font-semibold'>{label}</span>
      <input
        name={name}
        className={`input w-full ${touched && errors[name] ? 'input-error' : ''}`}
        value={form[name]}
        onChange={handleChange}
        {...props}
      />
      {touched && errors[name] && <span className='text-xs text-error'>{errors[name]}</span>}
    </label>
  )

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
      <label className='flex flex-col gap-1'>
        <span className='text-sm font-semibold'>Email</span>
        <input className='input w-full' value={user.email} disabled />
      </label>
      {field('name', 'Nombre y apellido', { autoComplete: 'name' })}
      {field('phone', 'Teléfono', { type: 'tel', autoComplete: 'tel', placeholder: '11 5555 5555' })}
      {field('address', 'Dirección de entrega', { autoComplete: 'street-address', placeholder: 'Calle 123, piso y depto' })}
      {field('city', 'Ciudad', { autoComplete: 'address-level2' })}

      {error && <div role='alert' className='alert alert-error text-sm'>{error}</div>}

      <button type='submit' className='btn btn-primary btn-lg uppercase tracking-wide mt-2' disabled={submitting}>
        {submitting && <span className='loading loading-spinner loading-sm' />}
        {submitting ? 'Procesando...' : 'Confirmar compra'}
      </button>
    </form>
  )
}

function Checkout () {
  const { user, checking } = useAuth()
  const { cart, totalPrice, clear } = useCart()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (buyerData) => {
    setSubmitting(true)
    setError(null)
    try {
      const orderId = await createOrder({
        buyer: { uid: user.uid, email: user.email, ...buyerData },
        cart,
        total: totalPrice
      })
      clear()
      navigate(`/order/${orderId}`, { replace: true })
    } catch {
      setError('No pudimos registrar tu compra. Intentá de nuevo en unos segundos.')
      setSubmitting(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className='flex flex-col items-center gap-4 py-24 px-4 text-center'>
        <h1 className='font-display text-3xl uppercase'>No hay nada para comprar</h1>
        <p className='opacity-70'>Tu carrito está vacío.</p>
        <Link to='/' className='btn btn-primary uppercase tracking-wide'>Ver productos</Link>
      </div>
    )
  }

  return (
    <div className='max-w-7xl mx-auto px-4 lg:px-10 mt-8'>
      <h1 className='font-display text-3xl md:text-4xl uppercase mb-8'>Checkout</h1>

      <div className='grid lg:grid-cols-[1fr_380px] gap-10 items-start'>
        <section>
          {/* Renderizado condicional según el estado de la sesión */}
          {checking && (
            <div className='flex justify-center py-16'><span className='loading loading-spinner loading-lg' /></div>
          )}

          {!checking && !user && (
            <div className='flex flex-col gap-4'>
              <div role='alert' className='alert'>
                <span>Para finalizar la compra iniciá sesión o creá una cuenta. Tu carrito se mantiene.</span>
              </div>
              <AuthForm />
            </div>
          )}

          {!checking && user && (
            <div className='max-w-xl'>
              <h2 className='font-semibold uppercase tracking-wide mb-4'>Datos de entrega</h2>
              <CheckoutForm key={user.displayName} user={user} onSubmit={handleSubmit} submitting={submitting} error={error} />
            </div>
          )}
        </section>

        <OrderSummary cart={cart} totalPrice={totalPrice} />
      </div>
    </div>
  )
}

export default Checkout
