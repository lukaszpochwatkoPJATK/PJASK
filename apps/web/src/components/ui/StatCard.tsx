type Accent = 'success' | 'warning' | 'danger' | 'neutral'

type StatCardProps = {
  accent?: Accent
  label: string
  value: string | number
  caption?: string
}

const bars: Record<Accent, string> = {
  success: 'bg-accent-progress',
  warning: 'bg-accent-warning',
  danger: 'bg-accent-brand',
  neutral: 'bg-accent-neutral',
}

export function StatCard({ accent = 'neutral', label, value, caption }: StatCardProps) {
  return (
    <div className='relative flex flex-col gap-1 overflow-hidden rounded-lg bg-bg-surface px-6 py-4 shadow-card'>
      <span className={`absolute inset-y-0 left-0 w-1 ${bars[accent]}`} />
      <span className='text-overline text-text-secondary uppercase'>{label}</span>
      <div className='flex items-baseline gap-2'>
        <span
          className={`text-display ${accent === 'danger' ? 'text-text-danger' : 'text-text-primary'}`}
        >
          {value}
        </span>
        {caption && <span className='text-caption text-text-secondary'>{caption}</span>}
      </div>
    </div>
  )
}
