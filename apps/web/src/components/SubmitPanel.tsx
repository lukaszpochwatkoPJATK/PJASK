import { useState } from 'react'
import type { Member, Project, ProjectFile, Task } from '../types'
import { Alert } from './ui/Alert'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { ModalHeader } from './ui/ModalHeader'
import { StatusBadge } from './ui/StatusBadge'

type SubmitPanelProps = {
  project: Project
  tasks: Task[]
  members: Member[]
  files: ProjectFile[]
  onShowTasks: () => void
  onDone: () => void
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function formatSize(sizeMb: number) {
  return `${sizeMb.toLocaleString('pl-PL', { maximumFractionDigits: 1 })} MB`
}

export function SubmitPanel({
  project,
  tasks,
  members,
  files,
  onShowTasks,
  onDone,
}: SubmitPanelProps) {
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null)
  const [triedSubmit, setTriedSubmit] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [submittedAt, setSubmittedAt] = useState<Date | null>(null)

  const doneCount = tasks.filter((t) => t.status === 'done').length
  const openCount = tasks.length - doneCount
  const locked = openCount > 0
  const selectedFile = files.find((f) => f.id === selectedFileId)
  const nameOf = (id: string) => members.find((m) => m.id === id)?.name ?? 'Nieznana osoba'

  function submit() {
    setTriedSubmit(true)
    if (selectedFile) {
      setConfirming(true)
    }
  }

  function confirm() {
    setConfirming(false)
    setSubmittedAt(new Date())
  }

  const taskList = (
    <ul className='flex flex-col gap-2'>
      {tasks.map((task) => {
        const done = task.status === 'done'
        return (
          <li key={task.id} className='flex items-center gap-3'>
            <span className={`flex ${done ? 'text-text-success' : 'text-text-danger'}`}>
              <Icon name={done ? 'check-circle' : 'clock'} />
            </span>
            <span className='min-w-0 flex-1 truncate text-body-14'>{task.title}</span>
            <span className='max-w-48 truncate text-caption text-text-secondary'>
              {nameOf(task.assigneeId)}
            </span>
            <span className='w-28 text-right'>
              {done ? (
                <StatusBadge variant='success' icon={<Icon name='check-circle' size='sm' />}>
                  Zrobione
                </StatusBadge>
              ) : (
                <StatusBadge variant='danger' icon={<Icon name='alert-circle' size='sm' />}>
                  Otwarte
                </StatusBadge>
              )}
            </span>
          </li>
        )
      })}
    </ul>
  )

  if (submittedAt && selectedFile) {
    const time = submittedAt.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    return (
      <section className='flex flex-col gap-6 rounded-lg bg-bg-surface p-6 shadow-card'>
        <div className='flex items-center gap-4'>
          <span className='flex size-12 items-center justify-center rounded-full border-2 border-text-success text-text-success'>
            <Icon name='check' />
          </span>
          <div className='flex flex-col gap-1'>
            <h2 className='text-h1'>Projekt oddany</h2>
            <p className='text-body-15 text-text-secondary'>
              Oddano {formatDate(submittedAt.toISOString())} o {time}. Prowadzący dostał plik{' '}
              {selectedFile.name}, a zespół – powiadomienie.
            </p>
          </div>
        </div>
        <div className='flex flex-col gap-3'>
          <h3>Kto zrobił które zadania</h3>
          {taskList}
        </div>
        <div>
          <Button icon={<Icon name='chevron-left' />} onClick={onDone}>
            Wróć do przeglądu
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className='flex flex-col gap-6 rounded-lg bg-bg-surface p-6 shadow-card'>
      <div className='flex flex-col gap-1'>
        <h2>Oddaj projekt w Gakko</h2>
        <p className='text-body-14 text-text-secondary'>
          Oddanie wyśle wybraną wersję końcową do prowadzącego w Gakko. Po oddaniu nie można już
          zmieniać plików ani zadań.
        </p>
      </div>

      {locked ? (
        <Alert title='Projekt nie jest jeszcze gotowy do oddania' icon={<Icon name='lock' />}>
          Najpierw trzeba zamknąć wszystkie zadania. Zostały {openCount} otwarte zadania.
        </Alert>
      ) : (
        <Alert
          variant='success'
          title='Wszystkie zadania są zamknięte'
          icon={<Icon name='check-circle' />}
        >
          Wybierz plik z wersją końcową i oddaj projekt.
        </Alert>
      )}

      <div className='flex flex-col gap-3'>
        <h3>
          Części projektu ({doneCount} z {tasks.length} zrobione)
        </h3>
        {tasks.length === 0 ? (
          <p className='text-body-14 text-text-secondary'>Brak zadań w projekcie.</p>
        ) : (
          taskList
        )}
      </div>

      {!locked && (
        <fieldset className='flex flex-col gap-3'>
          <legend className='mb-3 text-h3'>Wybierz wersję końcową</legend>
          {files.length === 0 && (
            <p className='text-body-14 text-text-secondary'>Nikt jeszcze nie dodał pliku.</p>
          )}
          {files.map((file) => (
            <label
              key={file.id}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 ${
                file.id === selectedFileId
                  ? 'border-border-focus bg-bg-subtle'
                  : 'border-border-default'
              }`}
            >
              <input
                type='radio'
                name='final-version'
                className='size-5 accent-action-primary'
                checked={file.id === selectedFileId}
                onChange={() => setSelectedFileId(file.id)}
              />
              <Icon name='file' className='text-text-secondary' />
              <span className='flex min-w-0 flex-col'>
                <span className='truncate text-body-14-medium'>{file.name}</span>
                <span className='truncate text-caption text-text-secondary'>
                  {nameOf(file.addedById)} · {formatDate(file.addedAt)} · {formatSize(file.sizeMb)}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
      )}

      {!locked && triedSubmit && !selectedFile && (
        <Alert
          variant='danger'
          title='Nie wybrano wersji końcowej'
          icon={<Icon name='alert-circle' />}
        >
          Zaznacz jeden plik, który ma trafić do prowadzącego.
        </Alert>
      )}

      <div className='flex gap-3'>
        <Button
          icon={<Icon name={locked ? 'lock' : 'upload'} />}
          onClick={submit}
          disabled={locked || files.length === 0}
        >
          Oddaj w Gakko
        </Button>
        {locked && (
          <Button variant='secondary' onClick={onShowTasks}>
            Zobacz otwarte zadania
          </Button>
        )}
      </div>

      {confirming && selectedFile && (
        <div className='fixed inset-0 z-10 flex items-center justify-center bg-bg-overlay/50 p-8'>
          <div
            role='dialog'
            aria-label='Oddać projekt w Gakko?'
            className='flex w-156 max-w-full flex-col gap-6 rounded-lg bg-bg-surface p-8 shadow-modal'
          >
            <ModalHeader title='Oddać projekt w Gakko?' />
            <p className='text-body-15'>
              Prowadzący ({project.teacher}) dostanie plik {selectedFile.name}. Po oddaniu nie można
              zmieniać plików ani zadań.
            </p>
            <div className='flex justify-end gap-3'>
              <Button variant='secondary' onClick={() => setConfirming(false)}>
                Anuluj
              </Button>
              <Button icon={<Icon name='upload' />} onClick={confirm}>
                Tak, oddaj projekt
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
