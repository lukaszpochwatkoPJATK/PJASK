import { Icon } from './ui/Icon'
import { IconButton } from './ui/IconButton'

type ToastProps = {
  message: string
  onClose: () => void
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <div
      role='status'
      className='fixed top-20 right-12 z-20 flex w-110 max-w-full items-center gap-3 rounded-lg border border-text-success bg-bg-surface py-2 pr-2 pl-4 shadow-dropdown'
    >
      <span className='flex text-text-success'>
        <Icon name='check-circle' />
      </span>
      <p className='flex-1 text-body-14-medium'>{message}</p>
      <IconButton icon={<Icon name='x' />} label='Zamknij' onClick={onClose} />
    </div>
  )
}
