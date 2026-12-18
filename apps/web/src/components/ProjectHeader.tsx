import type { Project, Screen } from '../types'
import { Button } from './ui/Button'
import { CountBadge } from './ui/CountBadge'
import { Icon } from './ui/Icon'

type ProjectHeaderProps = {
  project: Project
  active: Screen
  memberCount: number
  openTaskCount: number
  onSelect: (screen: Screen) => void
}

function formatDeadline(deadline: string) {
  const date = new Date(deadline)
  const day = date.toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
  const time = date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
  return `${day}, ${time}`
}

export function ProjectHeader({
  project,
  active,
  memberCount,
  openTaskCount,
  onSelect,
}: ProjectHeaderProps) {
  const tabs: { screen: Screen; label: string; count?: number }[] = [
    { screen: 'overview', label: 'Przegląd' },
    { screen: 'members', label: 'Członkowie', count: memberCount },
    { screen: 'submit', label: 'Oddaj projekt' },
  ]
  const canSubmit = openTaskCount === 0

  return (
    <header className='flex flex-col gap-4'>
      <div className='flex flex-col gap-2'>
        <p className='truncate text-caption text-text-secondary'>Moje projekty / {project.name}</p>

        <div className='flex items-start justify-between gap-6'>
          <div className='flex min-w-0 flex-col gap-1'>
            <h1 className='line-clamp-2'>{project.name}</h1>
            <p className='text-body-14 text-text-secondary'>
              {project.course} · {project.teacher} · Oddanie:{' '}
              <span className='text-body-14-medium text-text-danger'>
                {formatDeadline(project.deadline)}
              </span>
            </p>
          </div>

          <div className='flex shrink-0 flex-col items-end gap-1'>
            <Button
              icon={<Icon name={canSubmit ? 'upload' : 'lock'} />}
              disabled={!canSubmit}
              onClick={() => onSelect('submit')}
            >
              Oddaj projekt
            </Button>
            <p
              className={`text-caption ${canSubmit ? 'text-text-success' : 'text-text-secondary'}`}
            >
              {canSubmit
                ? 'Wszystkie zadania są zamknięte'
                : `Dostępne po zamknięciu wszystkich zadań (zostały ${openTaskCount})`}
            </p>
          </div>
        </div>
      </div>

      <nav className='flex gap-6 border-b border-border-default'>
        {tabs.map((tab) => {
          const isActive = tab.screen === active
          return (
            <button
              key={tab.screen}
              type='button'
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelect(tab.screen)}
              className={
                'flex items-center gap-2 border-b-2 px-1 pb-2 text-body-15 outline-none ' +
                'focus-visible:shadow-focus ' +
                (isActive
                  ? 'border-action-primary text-nav-active-fg'
                  : 'border-transparent text-text-secondary hover:text-text-primary')
              }
            >
              {tab.label}
              {tab.count !== undefined && <CountBadge count={tab.count} />}
            </button>
          )
        })}
      </nav>
    </header>
  )
}
