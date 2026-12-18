import { getProject, getTasks } from '../../data/api'
import { ProjectSummary } from '../ProjectSummary'

export function ProjectSummaryDemo() {
  const project = getProject()
  const tasks = getTasks()

  return (
    <div className='flex flex-col gap-10'>
      <ProjectSummary project={project} tasks={tasks} />
      <ProjectSummary project={project} tasks={[]} />
    </div>
  )
}
