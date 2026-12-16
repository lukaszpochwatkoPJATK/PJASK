import type { ReactNode } from 'react'

type Variant = 'info' | 'danger' | 'success'

type AlertProps = {
  variant?: Variant
  title: string
  icon?: ReactNode
  children?: ReactNode
}

const variants: Record<Variant, { box: string; title: string }> = {
  info: { box: 'bg-bg-subtle', title: 'text-text-primary' },
  danger: { box: 'bg-status-danger-bg', title: 'text-status-danger-fg' },
  success: { box: 'bg-status-success-bg', title: 'text-status-success-fg' },
}

export function Alert({ variant = 'info', title, icon, children }: AlertProps) {
  const colors = variants[variant]
  return (
    <div role='alert' className={`flex w-full gap-3 rounded-lg px-4 py-3 ${colors.box}`}>
      {icon && <span className={`flex ${colors.title}`}>{icon}</span>}
      <div className='flex flex-col gap-0.5'>
        <p className={`text-body-14-medium ${colors.title}`}>{title}</p>
        {children && <p className='text-body-14 text-text-primary'>{children}</p>}
      </div>
    </div>
  )
}
