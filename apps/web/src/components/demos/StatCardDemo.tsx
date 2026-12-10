import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu StatCard (issue #16).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function StatCardDemo() {
  return (
    <DemoPlaceholder
      name='StatCard'
      issue={16}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-357'
      props='accent success/warning/danger/neutral, label, value, caption'
      states='brak'
    />
  )
}
