import { useState } from 'react'
import { AppLayout } from './components/AppLayout'
import { getMe, getMember, getMemberTasks } from './data/api'
import { GalleryScreen } from './screens/GalleryScreen'
import { MembersScreen } from './screens/MembersScreen'
import { OverviewScreen } from './screens/OverviewScreen'
import { SubmitScreen } from './screens/SubmitScreen'
import { WarningScreen } from './screens/WarningScreen'
import type { Screen } from './types'

function App() {
  const [screen, setScreen] = useState<Screen>('overview')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [remindedIds, setRemindedIds] = useState<string[]>([])
  const [notice, setNotice] = useState<string | null>(null)

  function navigate(next: Screen, id?: string) {
    setScreen(next)
    setNotice(null)
    if (id) {
      setSelectedId(id)
    }
    window.scrollTo(0, 0)
  }

  function remindSent(memberId: string) {
    setRemindedIds((ids) => (ids.includes(memberId) ? ids : [...ids, memberId]))
    navigate('members')
    setNotice(`Wysłano upomnienie: ${getMember(memberId)?.name ?? 'osoba'}`)
  }

  const screenProps = {
    selectedId,
    onNavigate: navigate,
    remindedIds,
    notice,
    onRemindSent: remindSent,
    onCloseNotice: () => setNotice(null),
  }
  const me = getMe()
  const myOpenTaskCount = me ? getMemberTasks(me.id).filter((t) => t.status !== 'done').length : 0

  if (screen === 'gallery') {
    return <GalleryScreen />
  }

  return (
    <AppLayout me={me} myOpenTaskCount={myOpenTaskCount} onHome={() => navigate('overview')}>
      {screen === 'overview' && <OverviewScreen {...screenProps} />}
      {screen === 'members' && <MembersScreen {...screenProps} />}
      {screen === 'warning' && <WarningScreen {...screenProps} />}
      {screen === 'submit' && <SubmitScreen {...screenProps} />}
    </AppLayout>
  )
}

export default App
