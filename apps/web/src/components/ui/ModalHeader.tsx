type ModalHeaderProps = {
  title: string
}

export function ModalHeader({ title }: ModalHeaderProps) {
  return (
    <header className='flex w-full items-center gap-3'>
      <h2 className='text-h2 text-text-primary'>{title}</h2>
    </header>
  )
}
