import { Avatar } from '../ui/Avatar'

export function AvatarDemo() {
  return (
    <div className='flex items-center gap-4'>
      <Avatar initials='KN' size='sm' />
      <Avatar initials='KN' />
      <Avatar initials='mw' />
    </div>
  )
}
