import { getMember, getMemberTasks, isOverdue } from '../../data/api'
import { WarningForm } from '../WarningForm'

export function WarningFormDemo() {
  const late = getMember('m2')
  const onTime = getMember('m5')

  return (
    <div className='flex flex-wrap gap-6'>
      {late && (
        <WarningForm
          member={late}
          task={getMemberTasks(late.id).find(isOverdue)}
          onCancel={() => console.log('anuluj')}
          onSend={(id, message) => console.log('wyślij', id, message)}
        />
      )}
      {onTime && (
        <WarningForm
          member={onTime}
          onCancel={() => console.log('anuluj')}
          onSend={(id, message) => console.log('wyślij', id, message)}
        />
      )}
    </div>
  )
}
