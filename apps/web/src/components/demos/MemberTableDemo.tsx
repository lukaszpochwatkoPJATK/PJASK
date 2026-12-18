import { getMembers, getTasks } from '../../data/api'
import { MemberTable } from '../MemberTable'

export function MemberTableDemo() {
  return (
    <div className='flex flex-col gap-6'>
      <MemberTable
        members={getMembers()}
        tasks={getTasks()}
        onRemind={(id) => console.log('upomnij', id)}
      />
      <MemberTable members={[]} tasks={[]} onRemind={(id) => console.log('upomnij', id)} />
    </div>
  )
}
