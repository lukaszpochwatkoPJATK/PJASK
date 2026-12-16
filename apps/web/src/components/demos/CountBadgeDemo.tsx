import { CountBadge } from '../ui/CountBadge'

export function CountBadgeDemo() {
  return (
    <div className='flex items-center gap-4'>
      <CountBadge variant='danger' count={3} />
      <CountBadge count={3} />
      <CountBadge variant='danger' count={12} />
      <CountBadge count={120} />
    </div>
  )
}
