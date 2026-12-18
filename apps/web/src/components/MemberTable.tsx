import { isOverdue } from '../data/api'
import type { Member, Task } from '../types'
import { Avatar } from './ui/Avatar'
import { Button } from './ui/Button'
import { CountBadge } from './ui/CountBadge'
import { Icon } from './ui/Icon'
import { MemberTableHeader } from './ui/MemberTableHeader'
import { ProgressBar } from './ui/ProgressBar'
import { StatusBadge } from './ui/StatusBadge'

type MemberTableProps = {
  members: Member[]
  tasks: Task[]
  remindedIds?: string[]
  onRemind: (memberId: string) => void
}

export function MemberTable({ members, tasks, remindedIds = [], onRemind }: MemberTableProps) {
  return (
    <section className='flex flex-col gap-4 rounded-lg bg-bg-surface p-6 shadow-card'>
      <div className='flex items-center gap-3'>
        <h2>Członkowie zespołu</h2>
        <CountBadge count={members.length} />
        <Button variant='secondary' icon={<Icon name='users' />} className='ml-4'>
          Zaproś osobę
        </Button>
      </div>
      <p className='text-body-14 text-text-secondary'>
        Przy osobie z zadaniem po terminie zobaczysz przycisk „Upomnij”. Upomnienie trafia do PJASK
        i na e-mail uczelniany.
      </p>

      {members.length === 0 ? (
        <p className='text-body-14 text-text-secondary'>Nikt jeszcze nie dołączył do projektu.</p>
      ) : (
        <div className='flex flex-col'>
          <MemberTableHeader />
          <ul className='flex flex-col divide-y divide-border-default border-b border-border-default'>
            {members.map((member) => {
              const own = tasks.filter((t) => t.assigneeId === member.id)
              const done = own.filter((t) => t.status === 'done').length
              const late = own.filter(isOverdue).length
              const percent = own.length > 0 ? Math.round((done / own.length) * 100) : 0
              const reminded = remindedIds.includes(member.id)
              return (
                <li key={member.id} className='flex items-center gap-4 py-4'>
                  <Avatar initials={member.initials} />
                  <div className='flex min-w-0 flex-1 flex-col'>
                    <span className='truncate text-body-15-medium'>
                      {member.name}
                      {member.isMe && ' (Ty)'}
                    </span>
                    {member.role && (
                      <span className='truncate text-caption text-text-secondary'>
                        {member.role}
                      </span>
                    )}
                  </div>
                  <div className='flex w-50 flex-col gap-1'>
                    <ProgressBar value={percent} label={`Postęp: ${member.name}`} />
                    <span className='text-caption text-text-secondary'>
                      {own.length > 0 ? `${done} z ${own.length} zrobione` : 'Brak zadań'}
                    </span>
                  </div>
                  <div className='w-35'>
                    {reminded ? (
                      <StatusBadge variant='neutral' icon={<Icon name='send' size='sm' />}>
                        Upomniano dziś
                      </StatusBadge>
                    ) : late > 0 ? (
                      <StatusBadge variant='danger' icon={<Icon name='alert-circle' size='sm' />}>
                        {late} po terminie
                      </StatusBadge>
                    ) : (
                      <StatusBadge variant='success' icon={<Icon name='check-circle' size='sm' />}>
                        W terminie
                      </StatusBadge>
                    )}
                  </div>
                  <div className='flex w-30.5 justify-end'>
                    {late > 0 && !reminded && (
                      <Button
                        variant='secondary'
                        icon={<Icon name='send' />}
                        onClick={() => onRemind(member.id)}
                      >
                        Upomnij
                      </Button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
