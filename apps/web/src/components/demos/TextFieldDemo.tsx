import { DemoPlaceholder } from './DemoPlaceholder'

// Demo komponentu TextField (issue #9).
// Zastąp <DemoPlaceholder /> przykładami wszystkich wariantów i stanów komponentu.
export function TextFieldDemo() {
  return (
    <DemoPlaceholder
      name='TextField'
      issue={9}
      figma='https://www.figma.com/design/YK5y6eoYay0mibyDwRbGcP/PJATK---Wireframes?node-id=190-290'
      props='type input/textarea, label, value, helper, showHelper'
      states='focus, error, disabled'
    />
  )
}
