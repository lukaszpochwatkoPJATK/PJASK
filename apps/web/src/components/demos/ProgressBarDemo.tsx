import { ProgressBar } from '../ui/ProgressBar'

export function ProgressBarDemo() {
  return (
    <div className='flex max-w-100 flex-col gap-4'>
      <ProgressBar value={0} />
      <ProgressBar value={61} />
      <ProgressBar value={100} />
    </div>
  )
}
