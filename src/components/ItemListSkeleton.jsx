function ItemListSkeleton () {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10'>
      {[...Array(8)].map((_, i) => (
        <div key={i} className='flex flex-col gap-3'>
          <div className='skeleton aspect-[4/5] w-full' />
          <div className='skeleton h-4 w-3/4' />
          <div className='skeleton h-4 w-1/3' />
        </div>
      ))}
    </div>
  )
}

export default ItemListSkeleton
