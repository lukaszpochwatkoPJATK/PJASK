import { Icon } from '../ui/Icon'
import { StatusBadge } from '../ui/StatusBadge'

export function StatusBadgeDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <StatusBadge variant='danger' icon={<Icon name='alert-circle' size='sm' />}>
        Zaległe
      </StatusBadge>
      <StatusBadge variant='success' icon={<Icon name='check-circle' size='sm' />}>
        Zrobione
      </StatusBadge>
      <StatusBadge variant='warning' icon={<Icon name='clock' size='sm' />}>
        Termin blisko
      </StatusBadge>
      <StatusBadge variant='neutral' icon={<Icon name='lock' size='sm' />}>
        Zamknięte
      </StatusBadge>
      <StatusBadge variant='neutral'>Bez ikony</StatusBadge>
    </div>
  )
}
