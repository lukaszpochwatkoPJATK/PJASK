import { isOverdue } from '../data/api'
import type { Member, Task } from '../types'
import { Avatar } from './ui/Avatar'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { StatusBadge } from './ui/StatusBadge'

type TeamListProps = {
  members: Member[]
  tasks: Task[]
  onRemind: (memberId: string) => void
  onShowMembers: () => void
}

export function TeamList({ members, tasks, onRemind, onShowMembers }: TeamListProps) {
  return (
    <section className='flex flex-col gap-4 rounded-lg bg-bg-surface p-6 shadow-card'>
      <div className='flex items-center gap-3'>
        <h2>Zespół i otwarte zadania</h2>
        <Button variant='ghost' className='px-2' onClick={onShowMembers}>
          Członkowie
        </Button>
      </div>

      {members.length === 0 && (
        <p className='text-body-14 text-text-secondary'>Nikt jeszcze nie dołączył do projektu.</p>
      )}

      <ul className='flex flex-col divide-y divide-border-default'>
        {members.map((member) => {
          const late = tasks.filter((t) => t.assigneeId === member.id && isOverdue(t)).length
          return (
            <li key={member.id} className='flex items-center gap-4 py-3'>
              <Avatar initials={member.initials} />
              <div className='flex min-w-0 flex-1 flex-col'>
                <span className='truncate text-body-15-medium'>
                  {member.name}
                  {member.isMe && ' (Ty)'}
                </span>
                {member.role && (
                  <span className='truncate text-caption text-text-secondary'>{member.role}</span>
                )}
              </div>
              {late > 0 ? (
                <>
                  <StatusBadge variant='danger' icon={<Icon name='alert-circle' size='sm' />}>
                    {late} po terminie
                  </StatusBadge>
                  <Button
                    variant='secondary'
                    icon={<Icon name='send' />}
                    onClick={() => onRemind(member.id)}
                  >
                    Upomnij
                  </Button>
                </>
              ) : (
                <StatusBadge variant='success' icon={<Icon name='check-circle' size='sm' />}>
                  W terminie
                </StatusBadge>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
