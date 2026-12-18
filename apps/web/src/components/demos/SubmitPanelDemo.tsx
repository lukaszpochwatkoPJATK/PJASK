import { getFiles, getMembers, getProject, getTasks } from '../../data/api'
import { SubmitPanel } from '../SubmitPanel'

export function SubmitPanelDemo() {
  const tasks = getTasks()

  return (
    <div className='flex flex-col gap-6'>
      <SubmitPanel
        project={getProject()}
        tasks={tasks}
        members={getMembers()}
        files={getFiles()}
        onShowTasks={() => console.log('otwarte zadania')}
        onDone={() => console.log('gotowe')}
      />
      <SubmitPanel
        project={getProject()}
        tasks={tasks.map((t) => ({ ...t, status: 'done' }))}
        members={getMembers()}
        files={getFiles()}
        onShowTasks={() => console.log('otwarte zadania')}
        onDone={() => console.log('gotowe')}
      />
    </div>
  )
}
