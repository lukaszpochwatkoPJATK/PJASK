import { MemberTable } from '../components/MemberTable'
import { ProjectHeader } from '../components/ProjectHeader'
import { getMembers, getProject, getTasks } from '../data/api'
import type { ScreenProps } from '../types'

export function MembersScreen({ onNavigate }: ScreenProps) {
  const project = getProject()
  const members = getMembers()
  const tasks = getTasks()
  const openTaskCount = tasks.filter((t) => t.status !== 'done').length

  return (
    <main className='px-12 py-8'>
      <div className='mx-auto flex max-w-app flex-col gap-6'>
        <ProjectHeader
          project={project}
          active='members'
          memberCount={members.length}
          openTaskCount={openTaskCount}
          onSelect={(screen) => onNavigate(screen)}
        />
        <MemberTable members={members} tasks={tasks} onRemind={(id) => onNavigate('warning', id)} />
      </div>
    </main>
  )
}
