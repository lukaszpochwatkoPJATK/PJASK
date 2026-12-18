import { Button } from '../components/ui/Button'
import { WarningForm } from '../components/WarningForm'
import { getMember, getMemberTasks, isOverdue } from '../data/api'
import type { ScreenProps } from '../types'
import { MembersScreen } from './MembersScreen'

export function WarningScreen(props: ScreenProps) {
  const { selectedId, onNavigate, onRemindSent } = props
  const member = selectedId ? getMember(selectedId) : undefined
  const task = member ? getMemberTasks(member.id).find(isOverdue) : undefined

  return (
    <>
      <MembersScreen {...props} notice={null} />
      <div className='fixed inset-0 z-10 flex items-center justify-center bg-bg-overlay/50 p-8'>
        {member ? (
          <WarningForm
            member={member}
            task={task}
            onCancel={() => onNavigate('members')}
            onSend={(id) => onRemindSent(id)}
          />
        ) : (
          <section className='flex w-156 max-w-full flex-col gap-4 rounded-lg bg-bg-surface p-8 shadow-modal'>
            <p className='text-body-15'>Nie znaleziono osoby do upomnienia.</p>
            <div>
              <Button variant='secondary' onClick={() => onNavigate('members')}>
                Wróć do członków
              </Button>
            </div>
          </section>
        )}
      </div>
    </>
  )
}
