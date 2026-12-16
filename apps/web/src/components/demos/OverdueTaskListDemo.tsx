import { getMembers, getOverdueTasks, getTasks } from '../../data/api'
import { OverdueTaskList } from '../OverdueTaskList'

export function OverdueTaskListDemo() {
  const members = getMembers()
  const withLongTitle = getTasks().filter((t) => t.title.length > 60)

  return (
    <div className='grid grid-cols-2 gap-6'>
      <OverdueTaskList
        tasks={getOverdueTasks()}
        members={members}
        onRemind={(id) => console.log('upomnij', id)}
      />
      <div className='flex flex-col gap-6'>
        <OverdueTaskList
          tasks={[]}
          members={members}
          onRemind={(id) => console.log('upomnij', id)}
        />
        <OverdueTaskList
          tasks={withLongTitle}
          members={members}
          onRemind={(id) => console.log('upomnij', id)}
        />
      </div>
    </div>
  )
}
