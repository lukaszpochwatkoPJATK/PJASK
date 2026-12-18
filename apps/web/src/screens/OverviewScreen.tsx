import { OverdueTaskList } from '../components/OverdueTaskList'
import { ProjectHeader } from '../components/ProjectHeader'
import { ProjectSummary } from '../components/ProjectSummary'
import { TeamList } from '../components/TeamList'
import { getMembers, getOverdueTasks, getProject, getTasks } from '../data/api'
import type { ScreenProps } from '../types'

export function OverviewScreen({ onNavigate }: ScreenProps) {
  const project = getProject()
  const members = getMembers()
  const tasks = getTasks()
  const overdue = getOverdueTasks()
  const openTaskCount = tasks.filter((t) => t.status !== 'done').length

  return (
    <main className='px-12 py-8'>
      <div className='mx-auto flex w-full max-w-app flex-col gap-6 px-12'>
        <ProjectHeader
          project={project}
          active='overview'
          memberCount={members.length}
          openTaskCount={openTaskCount}
          onSelect={(screen) => onNavigate(screen)}
        />
        <ProjectSummary project={project} tasks={tasks} />
        <div className='grid grid-cols-2 items-start gap-6'>
          <OverdueTaskList
            tasks={overdue}
            members={members}
            onRemind={(id) => onNavigate('warning', id)}
          />
          <TeamList
            members={members}
            tasks={tasks}
            onRemind={(id) => onNavigate('warning', id)}
            onShowMembers={() => onNavigate('members')}
          />
        </div>
      </div>
    </main>
  )
}
