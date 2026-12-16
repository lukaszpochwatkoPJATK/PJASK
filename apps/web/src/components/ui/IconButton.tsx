import type { ComponentProps, ReactNode } from 'react'

type IconButtonProps = ComponentProps<'button'> & {
  icon: ReactNode
  label: string
}

export function IconButton({
  icon,
  label,
  type = 'button',
  className = '',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={
        'inline-flex size-10 items-center justify-center rounded-lg text-text-secondary ' +
        'transition-colors outline-none enabled:hover:bg-bg-subtle focus-visible:shadow-focus ' +
        `disabled:cursor-not-allowed disabled:text-text-disabled ${className}`
      }
      {...props}
    >
      {icon}
    </button>
  )
}
