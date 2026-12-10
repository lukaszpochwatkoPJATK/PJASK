import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu CountBadge (issue #13).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function CountBadgeDemo() {
  return (
    <DemoPlaceholder
      name='CountBadge'
      issue={13}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-197'
      props='type danger/neutral, count'
      states='brak'
    />
  )
}
