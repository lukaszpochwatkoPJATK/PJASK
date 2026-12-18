import { MemberTable } from '../components/MemberTable'
import { ProjectHeader } from '../components/ProjectHeader'
import { Toast } from '../components/Toast'
import { getMembers, getProject, getTasks } from '../data/api'
import type { ScreenProps } from '../types'

export function MembersScreen({ onNavigate, remindedIds, notice, onCloseNotice }: ScreenProps) {
  const project = getProject()
  const members = getMembers()
  const tasks = getTasks()
  const openTaskCount = tasks.filter((t) => t.status !== 'done').length

  return (
    <main className='px-12 py-8'>
      <div className='mx-auto flex w-full max-w-app flex-col gap-6 px-12'>
        <ProjectHeader
          project={project}
          active='members'
          memberCount={members.length}
          openTaskCount={openTaskCount}
          onSelect={(screen) => onNavigate(screen)}
        />
        <MemberTable
          members={members}
          tasks={tasks}
          remindedIds={remindedIds}
          onRemind={(id) => onNavigate('warning', id)}
        />
      </div>
      {notice && <Toast message={notice} onClose={onCloseNotice} />}
    </main>
  )
}
