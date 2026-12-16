import { useState } from 'react'
import { GalleryScreen } from './screens/GalleryScreen'
import { MembersScreen } from './screens/MembersScreen'
import { OverviewScreen } from './screens/OverviewScreen'
import { SubmitScreen } from './screens/SubmitScreen'
import { WarningScreen } from './screens/WarningScreen'
import type { Screen } from './types'

function App() {
  const [screen, setScreen] = useState<Screen>('overview')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  function navigate(next: Screen, id?: string) {
    setScreen(next)
    if (id) {
      setSelectedId(id)
    }
    window.scrollTo(0, 0)
  }

  const screenProps = { selectedId, onNavigate: navigate }

  return (
    <>
      {screen === 'overview' && <OverviewScreen {...screenProps} />}
      {screen === 'members' && <MembersScreen {...screenProps} />}
      {screen === 'warning' && <WarningScreen {...screenProps} />}
      {screen === 'submit' && <SubmitScreen {...screenProps} />}
      {screen === 'gallery' && <GalleryScreen />}
    </>
  )
}

export default App
