function ItemDetailSkeleton () {
  return (
    <div className='max-w-7xl mx-auto px-4 lg:px-10 mt-8 grid md:grid-cols-2 gap-10'>
      <div className='skeleton aspect-[4/5] w-full' />
      <div className='flex flex-col gap-5'>
        <div className='skeleton h-4 w-24' />
        <div className='skeleton h-10 w-3/4' />
        <div className='skeleton h-6 w-32' />
        <div className='skeleton h-20 w-full' />
        <div className='skeleton h-12 w-full' />
        <div className='skeleton h-12 w-full' />
      </div>
    </div>
  )
}

export default ItemDetailSkeleton
