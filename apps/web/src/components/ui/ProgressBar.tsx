type ProgressBarProps = {
  value: number
  label?: string
}

export function ProgressBar({ value, label = 'Postęp' }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, value))
  return (
    <div
      role='progressbar'
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className='h-2 w-full overflow-hidden rounded-full bg-bg-subtle'
    >
      <div className='h-full rounded-full bg-accent-progress' style={{ width: `${percent}%` }} />
    </div>
  )
}
