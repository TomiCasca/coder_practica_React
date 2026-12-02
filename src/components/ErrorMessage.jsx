function ErrorMessage ({ title = 'Algo salió mal', message, onRetry }) {
  return (
    <div className='max-w-lg mx-auto my-16 px-4 text-center flex flex-col items-center gap-4'>
      <div role='alert' className='alert alert-error w-full'>
        <span className='font-semibold'>{title}</span>
      </div>
      {message && <p className='opacity-75'>{message}</p>}
      {onRetry && (
        <button className='btn btn-primary' onClick={onRetry}>Reintentar</button>
      )}
    </div>
  )
}

export default ErrorMessage
