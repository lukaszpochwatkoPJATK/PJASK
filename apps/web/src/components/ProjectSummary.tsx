import { isOverdue } from '../data/api'
import type { Project, Task } from '../types'
import { ProgressBar } from './ui/ProgressBar'
import { StatCard } from './ui/StatCard'

type ProjectSummaryProps = {
  project: Project
  tasks: Task[]
}

const DAY = 24 * 60 * 60 * 1000

function tasksWord(count: number) {
  if (count === 1) return 'zadanie'
  const last = count % 10
  const lastTwo = count % 100
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'zadania'
  return 'zadań'
}

export function ProjectSummary({ project, tasks }: ProjectSummaryProps) {
  const done = tasks.filter((t) => t.status === 'done').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const overdue = tasks.filter(isOverdue).length
  const percent = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100)

  const deadline = new Date(project.deadline)
  const daysLeft = Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / DAY))

  return (
    <section className='flex flex-col gap-6'>
      <div className='grid grid-cols-4 gap-4'>
        <StatCard
          accent='success'
          label='Zrobione'
          value={done}
          caption={`z ${tasks.length} ${tasksWord(tasks.length)}`}
        />
        <StatCard
          accent='warning'
          label='W trakcie'
          value={inProgress}
          caption={tasksWord(inProgress)}
        />
        <StatCard
          accent={overdue > 0 ? 'danger' : 'neutral'}
          label='Po terminie'
          value={overdue}
          caption={overdue > 0 ? `${tasksWord(overdue)}, wymagają reakcji` : 'wszystko w terminie'}
        />
        <StatCard
          label='Do oddania'
          value={daysLeft}
          caption={`dni · ${deadline.toLocaleDateString('pl-PL')}`}
        />
      </div>

      <div className='flex flex-col gap-3 rounded-lg bg-bg-surface px-6 py-5 shadow-card'>
        <div className='flex items-center justify-between'>
          <h2 className='text-body-15-medium'>Postęp projektu</h2>
          <span className='text-body-15-medium'>{percent}%</span>
        </div>
        <ProgressBar value={percent} label='Postęp projektu' />
      </div>
    </section>
  )
}
