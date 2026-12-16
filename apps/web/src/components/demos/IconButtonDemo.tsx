import { Icon } from '../ui/Icon'
import { IconButton } from '../ui/IconButton'

export function IconButtonDemo() {
  return (
    <div className='flex items-center gap-4'>
      <IconButton icon={<Icon name='x' />} label='Zamknij' />
      <IconButton icon={<Icon name='search' />} label='Szukaj' />
      <IconButton icon={<Icon name='chevron-left' />} label='Wróć' />
      <IconButton icon={<Icon name='x' />} label='Zamknij' disabled />
    </div>
  )
}
