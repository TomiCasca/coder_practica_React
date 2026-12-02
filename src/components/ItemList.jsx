import Item from './Item'

function ItemList ({ items }) {
  if (items.length === 0) {
    return <p className='text-center opacity-70 py-16'>No hay productos en esta categoría por ahora.</p>
  }

  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10'>
      {items.map(item => <Item item={item} key={item.id} />)}
    </div>
  )
}

export default ItemList
