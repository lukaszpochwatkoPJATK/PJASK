import { ProjectHeader } from '../components/ProjectHeader'
import { SubmitPanel } from '../components/SubmitPanel'
import { getFiles, getMembers, getProject, getTasks } from '../data/api'
import type { ScreenProps } from '../types'

export function SubmitScreen({ onNavigate }: ScreenProps) {
  const project = getProject()
  const members = getMembers()
  const tasks = getTasks()
  const openTaskCount = tasks.filter((t) => t.status !== 'done').length

  return (
    <main className='px-12 py-8'>
      <div className='mx-auto flex w-full max-w-app flex-col gap-6 px-12'>
        <ProjectHeader
          project={project}
          active='submit'
          memberCount={members.length}
          openTaskCount={openTaskCount}
          onSelect={(screen) => onNavigate(screen)}
        />
        <SubmitPanel
          project={project}
          tasks={tasks}
          members={members}
          files={getFiles()}
          onShowTasks={() => onNavigate('overview')}
          onDone={() => onNavigate('overview')}
        />
      </div>
    </main>
  )
}
