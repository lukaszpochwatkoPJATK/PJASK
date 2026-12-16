import { getMembers, getTasks } from '../../data/api'
import { TeamList } from '../TeamList'

export function TeamListDemo() {
  return (
    <div className='grid grid-cols-2 gap-6'>
      <TeamList
        members={getMembers()}
        tasks={getTasks()}
        onRemind={(id) => console.log('upomnij', id)}
        onShowMembers={() => console.log('członkowie')}
      />
      <TeamList
        members={[]}
        tasks={[]}
        onRemind={(id) => console.log('upomnij', id)}
        onShowMembers={() => console.log('członkowie')}
      />
    </div>
  )
}
