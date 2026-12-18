import { useState } from 'react'
import type { Member, Task } from '../types'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { ModalHeader } from './ui/ModalHeader'
import { StatusBadge } from './ui/StatusBadge'
import { TextField } from './ui/TextField'

type WarningFormProps = {
  member: Member
  task?: Task
  onCancel: () => void
  onSend: (memberId: string, message: string) => void
}

const DAY = 24 * 60 * 60 * 1000

function lateInfo(dueDate: string) {
  const due = new Date(`${dueDate}T23:59`)
  const days = Math.max(1, Math.floor((Date.now() - due.getTime()) / DAY))
  const short = due.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' })
  return `termin ${short} · ${days} ${days === 1 ? 'dzień' : 'dni'} spóźnienia`
}

export function WarningForm({ member, task, onCancel, onSend }: WarningFormProps) {
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const empty = message.trim() === ''
  const showError = submitted && empty

  function send() {
    setSubmitted(true)
    if (!empty) {
      onSend(member.id, message.trim())
    }
  }

  function fillTemplate() {
    setMessage(
      task
        ? `Cześć, zadanie „${task.title}” jest po terminie. Daj znać, kiedy je skończysz albo czy potrzebujesz pomocy.`
        : 'Cześć, masz zadanie po terminie. Daj znać, kiedy je skończysz albo czy potrzebujesz pomocy.',
    )
  }

  return (
    <section
      role='dialog'
      aria-label={`Upomnij: ${member.name}`}
      className='flex w-156 max-w-full flex-col gap-6 rounded-lg bg-bg-surface p-8 shadow-modal'
    >
      <ModalHeader title={`Upomnij: ${member.name}`} />

      {task ? (
        <div className='flex flex-col gap-1'>
          <span className='text-caption text-text-secondary'>Zaległe zadanie</span>
          <div className='flex min-w-0 flex-wrap items-center gap-2'>
            <span className='min-w-0 truncate text-body-15-medium'>{task.title}</span>
            <StatusBadge variant='danger' icon={<Icon name='alert-circle' size='sm' />}>
              Po terminie
            </StatusBadge>
            <span className='text-caption text-text-danger'>{lateInfo(task.dueDate)}</span>
          </div>
        </div>
      ) : (
        <p className='text-body-14 text-text-secondary'>Ta osoba nie ma zadań po terminie.</p>
      )}

      <div className='flex flex-col gap-3'>
        <TextField
          label={`Wiadomość: ${member.name}`}
          multiline
          value={message}
          placeholder='Napisz, czego dotyczy upomnienie…'
          error={showError}
          helper={showError ? 'Wpisz treść wiadomości, zanim wyślesz upomnienie.' : undefined}
          onChange={setMessage}
        />
        <div>
          <Button variant='ghost' icon={<Icon name='send' />} onClick={fillTemplate}>
            Użyj gotowej treści
          </Button>
        </div>
      </div>

      <div className='flex justify-end gap-3'>
        <Button variant='secondary' onClick={onCancel}>
          Anuluj
        </Button>
        <Button icon={<Icon name='send' />} onClick={send}>
          Wyślij upomnienie
        </Button>
      </div>
    </section>
  )
}
