type Size = 'sm' | 'md'

type AvatarProps = {
  initials: string
  size?: Size
}

const sizes: Record<Size, string> = {
  sm: 'size-6 text-overline',
  md: 'size-10 text-caption-medium',
}

export function Avatar({ initials, size = 'md' }: AvatarProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-bg-subtle text-text-primary uppercase ${sizes[size]}`}
    >
      {initials.slice(0, 2)}
    </span>
  )
}
