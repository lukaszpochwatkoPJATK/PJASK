import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu Alert (issue #17).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function AlertDemo() {
  return (
    <DemoPlaceholder
      name='Alert'
      issue={17}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-547'
      props='type info/danger/success, title, body, icon'
      states='brak'
    />
  )
}
