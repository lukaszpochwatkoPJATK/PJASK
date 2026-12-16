import { TextField } from '../ui/TextField'

export function TextFieldDemo() {
  return (
    <div className='grid max-w-120 gap-6'>
      <TextField
        label='Nazwa projektu'
        placeholder='np. Aplikacja PJASK'
        helper='Widoczna dla zespołu'
      />
      <TextField
        label='Kod zaproszenia'
        defaultValue='PJ-12'
        error
        helper='Kod musi mieć 6 znaków'
      />
      <TextField label='Prowadzący' defaultValue='dr Jan Kowalski' disabled />
      <TextField
        label='Opis'
        multiline
        placeholder='Krótko, czego dotyczy projekt'
        helper='Maksymalnie 500 znaków'
      />
    </div>
  )
}
