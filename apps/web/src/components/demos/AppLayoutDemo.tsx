import { getMe, getMemberTasks } from '../../data/api'
import { AppLayout } from '../AppLayout'

export function AppLayoutDemo() {
  const me = getMe()
  const myOpen = me ? getMemberTasks(me.id).filter((t) => t.status !== 'done').length : 0

  return (
    <div className='flex flex-col gap-10'>
      <div className='h-96 overflow-hidden rounded-lg shadow-card'>
        <AppLayout me={me} myOpenTaskCount={myOpen} onHome={() => console.log('strona główna')}>
          <p className='p-8'>Treść ekranu</p>
        </AppLayout>
      </div>
      <div className='h-96 overflow-hidden rounded-lg shadow-card'>
        <AppLayout myOpenTaskCount={0} onHome={() => console.log('strona główna')}>
          <p className='p-8'>Bez zalogowanej osoby i bez otwartych zadań</p>
        </AppLayout>
      </div>
    </div>
  )
}
