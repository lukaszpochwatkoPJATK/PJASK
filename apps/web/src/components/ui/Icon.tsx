import type { ComponentProps } from 'react'

export const iconNames = [
  'send',
  'lock',
  'check',
  'check-circle',
  'alert-circle',
  'clock',
  'x',
  'folder',
  'bell',
  'users',
  'file',
  'chevron-left',
  'search',
  'calendar',
  'archive',
  'help',
  'check-square',
  'upload',
] as const

export type IconName = (typeof iconNames)[number]
type Size = 'sm' | 'md'

const sizes: Record<Size, string> = {
  sm: 'size-4',
  md: 'size-5',
}

type IconProps = ComponentProps<'span'> & {
  name: IconName
  size?: Size
}

// svg jako maska, dzięki temu ikona ma kolor tekstu (currentColor)
export function Icon({ name, size = 'md', className = '', style, ...props }: IconProps) {
  const url = `${import.meta.env.BASE_URL}icons/${name}.svg`
  return (
    <span
      aria-hidden='true'
      className={`inline-block shrink-0 bg-current ${sizes[size]} ${className}`}
      style={{
        maskImage: `url(${url})`,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        ...style,
      }}
      {...props}
    />
  )
}
