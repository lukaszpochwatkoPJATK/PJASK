import type { ReactNode } from 'react'

type Variant = 'danger' | 'success' | 'warning' | 'neutral'

type StatusBadgeProps = {
  variant?: Variant
  icon?: ReactNode
  children: ReactNode
}

const variants: Record<Variant, string> = {
  danger: 'bg-status-danger-bg text-status-danger-fg',
  success: 'bg-status-success-bg text-status-success-fg',
  warning: 'bg-status-warning-bg text-status-warning-fg',
  neutral: 'bg-bg-subtle text-text-primary',
}

export function StatusBadge({ variant = 'neutral', icon, children }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-caption-medium ${variants[variant]}`}
    >
      {icon}
      {children}
    </span>
  )
}
