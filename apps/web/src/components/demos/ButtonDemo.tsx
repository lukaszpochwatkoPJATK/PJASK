import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

export function ButtonDemo() {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-wrap items-center gap-4'>
        <Button>Primary</Button>
        <Button variant='secondary'>Secondary</Button>
        <Button variant='ghost'>Ghost</Button>
      </div>
      <div className='flex flex-wrap items-center gap-4'>
        <Button icon={<Icon name='send' />}>Oddaj projekt</Button>
        <Button variant='secondary' icon={<Icon name='upload' />}>
          Prześlij plik
        </Button>
        <Button variant='ghost' icon={<Icon name='bell' />}>
          Upomnij
        </Button>
      </div>
      <div className='flex flex-wrap items-center gap-4'>
        <Button disabled>Primary</Button>
        <Button variant='secondary' disabled>
          Secondary
        </Button>
        <Button variant='ghost' disabled>
          Ghost
        </Button>
      </div>
    </div>
  )
}
