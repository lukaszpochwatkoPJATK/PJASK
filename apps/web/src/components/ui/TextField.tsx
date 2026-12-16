import { useId } from 'react'
import { Icon } from './Icon'

type TextFieldProps = {
  label: string
  helper?: string
  error?: boolean
  multiline?: boolean
  name?: string
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  onChange?: (value: string) => void
}

const field =
  'w-full rounded-lg border bg-bg-surface px-3 text-body-14 text-text-primary outline-none ' +
  'placeholder:text-text-disabled focus:shadow-focus focus:ring-1 focus:ring-inset ' +
  'disabled:cursor-not-allowed disabled:bg-bg-subtle disabled:text-text-disabled'

export function TextField({
  label,
  helper,
  error = false,
  multiline = false,
  onChange,
  ...props
}: TextFieldProps) {
  const id = useId()
  const helperId = `${id}-helper`

  const state = error
    ? 'border-border-danger ring-1 ring-inset ring-border-danger'
    : 'border-border-input focus:border-border-focus focus:ring-border-focus'

  const common = {
    id,
    'aria-invalid': error,
    'aria-describedby': helper ? helperId : undefined,
    ...props,
  }

  return (
    <div className='flex w-full flex-col gap-1'>
      <label htmlFor={id} className='text-body-14-medium text-text-primary'>
        {label}
      </label>

      {multiline ? (
        <textarea
          {...common}
          rows={5}
          onChange={(e) => onChange?.(e.target.value)}
          className={`${field} ${state} min-h-32 resize-y py-3`}
        />
      ) : (
        <input
          {...common}
          type='text'
          onChange={(e) => onChange?.(e.target.value)}
          className={`${field} ${state} h-10`}
        />
      )}

      {helper && (
        <p
          id={helperId}
          className={`flex items-center gap-1 text-caption ${error ? 'text-text-danger' : 'text-text-secondary'}`}
        >
          <Icon name='alert-circle' size='sm' />
          {helper}
        </p>
      )}
    </div>
  )
}
