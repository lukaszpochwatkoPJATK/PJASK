import type { ReactNode } from 'react'
import type { Member } from '../types'
import { Avatar } from './ui/Avatar'
import { CountBadge } from './ui/CountBadge'
import { Icon, type IconName } from './ui/Icon'
import { IconButton } from './ui/IconButton'

type AppLayoutProps = {
  me?: Member
  myOpenTaskCount: number
  onHome: () => void
  children: ReactNode
}

const navItem =
  'flex h-10 w-full items-center gap-3 rounded-lg px-3 text-body-15 outline-none ' +
  'focus-visible:shadow-focus'

function NavButton({
  icon,
  label,
  active = false,
  count,
  onClick,
}: {
  icon: IconName
  label: string
  active?: boolean
  count?: number
  onClick?: () => void
}) {
  return (
    <button
      type='button'
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={`${navItem} ${
        active
          ? 'relative bg-nav-active-bg text-nav-active-fg'
          : 'text-text-primary hover:bg-bg-subtle'
      }`}
    >
      {active && <span className='absolute inset-y-0 left-0 w-1 rounded-full bg-action-primary' />}
      <Icon name={icon} />
      <span className='flex-1 truncate text-left'>{label}</span>
      {count !== undefined && count > 0 && <CountBadge variant='danger' count={count} />}
    </button>
  )
}

export function AppLayout({ me, myOpenTaskCount, onHome, children }: AppLayoutProps) {
  return (
    <div className='flex min-h-screen flex-col'>
      <header className='flex h-16 shrink-0 items-center justify-between border-b border-border-default bg-bg-surface px-6'>
        <button
          type='button'
          onClick={onHome}
          className='flex items-center gap-3 rounded-lg outline-none focus-visible:shadow-focus'
        >
          <span className='flex size-8 items-center justify-center rounded-lg bg-accent-brand text-h3 text-text-on-accent'>
            G
          </span>
          <span className='text-h2'>Gakko</span>
          <span className='text-body-15-medium text-text-link'>PJASK</span>
        </button>

        <button
          type='button'
          className='flex h-10 w-100 items-center gap-2 rounded-full bg-bg-subtle px-4 text-body-14 text-text-secondary outline-none focus-visible:shadow-focus'
        >
          <Icon name='search' />
          Szukaj zadań, projektów i osób
        </button>

        <div className='flex items-center gap-3'>
          <IconButton icon={<Icon name='bell' />} label='Powiadomienia' />
          {me && (
            <div className='flex items-center gap-3'>
              <Avatar initials={me.initials} />
              <div className='flex flex-col'>
                <span className='text-body-14-medium'>{me.name}</span>
                {me.role && <span className='text-caption text-text-secondary'>{me.role}</span>}
              </div>
            </div>
          )}
        </div>
      </header>

      <div className='flex flex-1'>
        <aside className='flex w-60 shrink-0 flex-col gap-1 border-r border-border-default bg-bg-surface p-3'>
          <p className='px-3 py-2 text-overline text-text-secondary uppercase'>PJASK</p>
          <nav className='flex flex-col gap-1'>
            <NavButton icon='folder' label='Moje projekty' active onClick={onHome} />
            <NavButton icon='check-square' label='Moje zadania' count={myOpenTaskCount} />
            <NavButton icon='calendar' label='Kalendarz' />
            <NavButton icon='bell' label='Powiadomienia' />
            <NavButton icon='archive' label='Archiwum' />
          </nav>
          <hr className='my-2 border-border-default' />
          <NavButton icon='help' label='Pomoc' />
          <NavButton icon='chevron-left' label='Wróć do Gakko' />
        </aside>

        <div className='min-w-0 flex-1'>{children}</div>
      </div>
    </div>
  )
}
