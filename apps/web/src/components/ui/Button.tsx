import type { ComponentProps, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
  icon?: ReactNode
}

const base =
  'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-body-14-medium ' +
  'transition-colors outline-none focus-visible:shadow-focus disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary:
    'bg-action-primary text-text-on-accent enabled:hover:bg-action-primary-hover ' +
    'disabled:bg-action-primary-disabled',
  secondary:
    'border border-action-secondary-border bg-action-secondary text-text-primary ' +
    'enabled:hover:bg-action-secondary-hover focus-visible:border-border-focus ' +
    'disabled:border-border-default disabled:bg-bg-subtle disabled:text-text-disabled',
  ghost: 'text-text-link enabled:hover:bg-status-danger-bg disabled:text-text-disabled',
}

export function Button({
  variant = 'primary',
  icon,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {icon}
      {children}
    </button>
  )
}
