import { useState } from 'react'

function ItemCount ({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial)

  const increase = () => setCount(prev => prev + 1)
  const decrease = () => setCount(prev => prev - 1)

  if (stock <= 0) {
    return <button className='btn btn-disabled btn-block btn-lg' disabled>Sin stock</button>
  }

  return (
    <div className='flex gap-3'>
      <div className='join border border-base-content'>
        <button className='btn btn-ghost join-item' onClick={decrease} disabled={count <= 1} aria-label='Restar uno'>−</button>
        <span className='join-item w-10 flex items-center justify-center font-semibold'>{count}</span>
        <button className='btn btn-ghost join-item' onClick={increase} disabled={count >= stock} aria-label='Sumar uno'>+</button>
      </div>
      <button
        className='btn btn-primary btn-lg flex-1 uppercase tracking-wide'
        onClick={() => {
          onAdd(count)
          setCount(1)
        }}
      >
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
