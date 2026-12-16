type Variant = 'danger' | 'neutral'

type CountBadgeProps = {
  variant?: Variant
  count: number
}

const variants: Record<Variant, string> = {
  danger: 'bg-action-primary text-text-on-accent',
  neutral: 'bg-bg-subtle text-text-primary',
}

export function CountBadge({ variant = 'neutral', count }: CountBadgeProps) {
  return (
    <span
      className={`inline-flex h-5 min-w-6 items-center justify-center rounded-full px-2 text-caption-medium ${variants[variant]}`}
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}
