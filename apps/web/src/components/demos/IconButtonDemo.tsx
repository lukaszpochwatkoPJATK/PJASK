import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu IconButton (issue #10).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function IconButtonDemo() {
  return (
    <DemoPlaceholder
      name='IconButton'
      issue={10}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-188'
      props='icon, label (dla czytnika ekranu)'
      states='hover, focus, disabled'
    />
  )
}
