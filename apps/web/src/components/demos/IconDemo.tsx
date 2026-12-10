import { Icon, iconNames } from '../ui/Icon'

export function IconDemo() {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-wrap gap-4'>
        {iconNames.map((name) => (
          <div key={name} className='flex w-24 flex-col items-center gap-1'>
            <Icon name={name} />
            <span className='text-xs'>{name}</span>
          </div>
        ))}
      </div>
      <div className='flex items-center gap-4'>
        <Icon name='bell' size='sm' />
        <Icon name='bell' />
      </div>
    </div>
  )
}
