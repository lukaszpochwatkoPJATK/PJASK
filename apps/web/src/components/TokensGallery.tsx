const primitives = [
  { name: 'red-50', className: 'bg-red-50' },
  { name: 'red-100', className: 'bg-red-100' },
  { name: 'red-200', className: 'bg-red-200' },
  { name: 'red-500', className: 'bg-red-500' },
  { name: 'red-600', className: 'bg-red-600' },
  { name: 'red-700', className: 'bg-red-700' },
  { name: 'red-900', className: 'bg-red-900' },
  { name: 'neutral-0', className: 'bg-neutral-0' },
  { name: 'neutral-50', className: 'bg-neutral-50' },
  { name: 'neutral-100', className: 'bg-neutral-100' },
  { name: 'neutral-200', className: 'bg-neutral-200' },
  { name: 'neutral-300', className: 'bg-neutral-300' },
  { name: 'neutral-400', className: 'bg-neutral-400' },
  { name: 'neutral-500', className: 'bg-neutral-500' },
  { name: 'neutral-600', className: 'bg-neutral-600' },
  { name: 'neutral-700', className: 'bg-neutral-700' },
  { name: 'neutral-800', className: 'bg-neutral-800' },
  { name: 'neutral-900', className: 'bg-neutral-900' },
  { name: 'green-50', className: 'bg-green-50' },
  { name: 'green-500', className: 'bg-green-500' },
  { name: 'green-600', className: 'bg-green-600' },
  { name: 'green-700', className: 'bg-green-700' },
  { name: 'amber-50', className: 'bg-amber-50' },
  { name: 'amber-500', className: 'bg-amber-500' },
  { name: 'amber-700', className: 'bg-amber-700' },
]

const semantic = [
  { name: 'bg-canvas', className: 'bg-bg-canvas' },
  { name: 'bg-surface', className: 'bg-bg-surface' },
  { name: 'bg-subtle', className: 'bg-bg-subtle' },
  { name: 'bg-overlay', className: 'bg-bg-overlay' },
  { name: 'text-primary', className: 'bg-text-primary' },
  { name: 'text-secondary', className: 'bg-text-secondary' },
  { name: 'text-disabled', className: 'bg-text-disabled' },
  { name: 'text-on-accent', className: 'bg-text-on-accent' },
  { name: 'text-link', className: 'bg-text-link' },
  { name: 'text-danger', className: 'bg-text-danger' },
  { name: 'text-success', className: 'bg-text-success' },
  { name: 'text-warning', className: 'bg-text-warning' },
  { name: 'border-default', className: 'bg-border-default' },
  { name: 'border-input', className: 'bg-border-input' },
  { name: 'border-focus', className: 'bg-border-focus' },
  { name: 'border-danger', className: 'bg-border-danger' },
  { name: 'action-primary', className: 'bg-action-primary' },
  { name: 'action-primary-hover', className: 'bg-action-primary-hover' },
  { name: 'action-primary-disabled', className: 'bg-action-primary-disabled' },
  { name: 'action-secondary', className: 'bg-action-secondary' },
  { name: 'action-secondary-hover', className: 'bg-action-secondary-hover' },
  { name: 'action-secondary-border', className: 'bg-action-secondary-border' },
  { name: 'status-danger-bg', className: 'bg-status-danger-bg' },
  { name: 'status-danger-fg', className: 'bg-status-danger-fg' },
  { name: 'status-success-bg', className: 'bg-status-success-bg' },
  { name: 'status-success-fg', className: 'bg-status-success-fg' },
  { name: 'status-warning-bg', className: 'bg-status-warning-bg' },
  { name: 'status-warning-fg', className: 'bg-status-warning-fg' },
  { name: 'accent-brand', className: 'bg-accent-brand' },
  { name: 'accent-progress', className: 'bg-accent-progress' },
  { name: 'accent-warning', className: 'bg-accent-warning' },
  { name: 'accent-neutral', className: 'bg-accent-neutral' },
  { name: 'nav-active-bg', className: 'bg-nav-active-bg' },
  { name: 'nav-active-fg', className: 'bg-nav-active-fg' },
]

const texts = [
  { className: 'text-display', label: 'Display 32 SemiBold' },
  { className: 'text-h1', label: 'Heading H1 28 SemiBold' },
  { className: 'text-h2', label: 'Heading H2 18 SemiBold' },
  { className: 'text-h3', label: 'Heading H3 16 Medium' },
  { className: 'text-body-15', label: 'Body 15 Regular' },
  { className: 'text-body-15-medium', label: 'Body 15 Medium' },
  { className: 'text-body-14', label: 'Body 14 Regular' },
  { className: 'text-body-14-medium', label: 'Body 14 Medium' },
  { className: 'text-caption', label: 'Caption 12 Regular' },
  { className: 'text-caption-medium', label: 'Caption 12 Medium' },
  { className: 'text-overline uppercase', label: 'Overline 11 SemiBold' },
]

const shadows = [
  { name: 'shadow-card', className: 'shadow-card' },
  { name: 'shadow-dropdown', className: 'shadow-dropdown' },
  { name: 'shadow-modal', className: 'shadow-modal' },
  { name: 'shadow-focus', className: 'shadow-focus' },
]

const radii = [
  { name: 'rounded-sm (4px)', className: 'rounded-sm' },
  { name: 'rounded-lg (8px)', className: 'rounded-lg' },
  { name: 'rounded-xl (12px)', className: 'rounded-xl' },
  { name: 'rounded-full', className: 'rounded-full' },
]

function Swatches({ items }: { items: { name: string; className: string }[] }) {
  return (
    <div className='flex flex-wrap gap-4'>
      {items.map((item) => (
        <div key={item.name} className='flex w-28 flex-col gap-1'>
          <div className={`h-12 rounded-lg border border-border-default ${item.className}`} />
          <span className='text-caption text-text-secondary'>{item.name}</span>
        </div>
      ))}
    </div>
  )
}

export function TokensGallery() {
  return (
    <section className='mx-auto flex max-w-app flex-col gap-6 p-8'>
      <h1>Galeria tokenów</h1>

      <h2>Kolory: primitives</h2>
      <Swatches items={primitives} />

      <h2>Kolory: semantic</h2>
      <Swatches items={semantic} />

      <h2>Tekst</h2>
      <div className='flex flex-col gap-3'>
        {texts.map((text) => (
          <p key={text.className} className={text.className}>
            {text.label}
          </p>
        ))}
      </div>

      <h2>Cienie</h2>
      <div className='flex flex-wrap gap-8'>
        {shadows.map((shadow) => (
          <div key={shadow.name} className='flex flex-col gap-2'>
            <div className={`size-24 rounded-lg bg-bg-surface ${shadow.className}`} />
            <span className='text-caption text-text-secondary'>{shadow.name}</span>
          </div>
        ))}
      </div>

      <h2>Zaokrąglenia</h2>
      <div className='flex flex-wrap gap-8'>
        {radii.map((radius) => (
          <div key={radius.name} className='flex flex-col gap-2'>
            <div
              className={`size-24 border border-border-input bg-bg-subtle ${radius.className}`}
            />
            <span className='text-caption text-text-secondary'>{radius.name}</span>
          </div>
        ))}
      </div>

      <h2>Szerokość treści</h2>
      <div className='w-full rounded-lg bg-bg-subtle p-4 text-caption text-text-secondary'>
        max-w-app (75rem = 1200px)
      </div>
    </section>
  )
}
