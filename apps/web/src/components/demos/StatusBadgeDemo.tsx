import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu StatusBadge (issue #12).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function StatusBadgeDemo() {
  return (
    <DemoPlaceholder
      name='StatusBadge'
      issue={12}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-219'
      props='type danger/success/warning/neutral, label, icon'
      states='brak'
    />
  )
}
