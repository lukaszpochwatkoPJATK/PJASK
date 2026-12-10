import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu Button (issue #8).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function ButtonDemo() {
  return (
    <DemoPlaceholder
      name='Button'
      issue={8}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-173'
      props='type primary/secondary/ghost, icon?, children'
      states='hover, focus, disabled'
    />
  )
}
