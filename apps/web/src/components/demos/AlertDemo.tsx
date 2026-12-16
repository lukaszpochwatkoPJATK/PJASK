import { Alert } from '../ui/Alert'
import { Icon } from '../ui/Icon'

export function AlertDemo() {
  return (
    <div className='flex max-w-160 flex-col gap-4'>
      <Alert title='Projekt jest zamknięty' icon={<Icon name='lock' />}>
        Prowadzący przyjął projekt, zmiany nie są już możliwe.
      </Alert>
      <Alert variant='danger' title='Nie udało się wysłać' icon={<Icon name='alert-circle' />}>
        Sprawdź połączenie z internetem i spróbuj jeszcze raz.
      </Alert>
      <Alert variant='success' title='Projekt oddany' icon={<Icon name='check-circle' />}>
        Prowadzący dostał powiadomienie.
      </Alert>
      <Alert title='Sam tytuł, bez opisu i ikony' />
    </div>
  )
}
