import type { Member, Task } from '../types'
import { Alert } from './ui/Alert'
import { Avatar } from './ui/Avatar'
import { Button } from './ui/Button'
import { CountBadge } from './ui/CountBadge'
import { Icon } from './ui/Icon'
import { StatusBadge } from './ui/StatusBadge'

type OverdueTaskListProps = {
  tasks: Task[]
  members: Member[]
  onRemind: (memberId: string) => void
}

const DAY = 24 * 60 * 60 * 1000

function lateInfo(dueDate: string) {
  const due = new Date(`${dueDate}T23:59`)
  const days = Math.max(1, Math.floor((Date.now() - due.getTime()) / DAY))
  const short = due.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })
  return `termin ${short} · ${days} ${days === 1 ? 'dzień' : 'dni'} spóźnienia`
}

export function OverdueTaskList({ tasks, members, onRemind }: OverdueTaskListProps) {
  return (
    <section className='flex flex-col gap-4 rounded-lg bg-bg-surface p-6 shadow-card'>
      <div className='flex items-center gap-3'>
        <h2>Zaległe zadania</h2>
        <CountBadge variant={tasks.length > 0 ? 'danger' : 'neutral'} count={tasks.length} />
      </div>

      {tasks.length === 0 && (
        <Alert variant='success' title='Brak zaległych zadań' icon={<Icon name='check-circle' />}>
          Wszyscy są w terminie.
        </Alert>
      )}

      <ul className='flex flex-col divide-y divide-border-default'>
        {tasks.map((task) => {
          const member = members.find((m) => m.id === task.assigneeId)
          return (
            <li key={task.id} className='flex items-center gap-4 py-3'>
              <div className='flex min-w-0 flex-1 flex-col gap-1'>
                <h3 className='truncate text-body-15-medium'>{task.title}</h3>
                <div className='flex flex-wrap items-center gap-2'>
                  <StatusBadge variant='danger' icon={<Icon name='alert-circle' size='sm' />}>
                    Po terminie
                  </StatusBadge>
                  <span className='text-caption text-text-danger'>{lateInfo(task.dueDate)}</span>
                </div>
                {member && (
                  <div className='flex items-center gap-2'>
                    <Avatar initials={member.initials} size='sm' />
                    <span className='truncate text-caption text-text-secondary'>{member.name}</span>
                  </div>
                )}
              </div>
              {member && (
                <Button
                  variant='secondary'
                  icon={<Icon name='send' />}
                  onClick={() => onRemind(member.id)}
                >
                  Upomnij
                </Button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
