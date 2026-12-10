type DemoPlaceholderProps = {
  name: string
  issue: number
  figma: string
  props: string
  states: string
}

const repo = 'https://github.com/lukaszpochwatkoPJATK/PJASK/issues/'

// Zaślepka pokazywana w galerii, dopóki komponent nie ma prawdziwego dema.
export function DemoPlaceholder({ name, issue, figma, props, states }: DemoPlaceholderProps) {
  return (
    <div className='rounded-lg border border-dashed border-border p-4 text-sm text-text-muted'>
      <p className='font-semibold text-text'>{name}: do zrobienia</p>
      <dl className='mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1'>
        <dt>Warianty (props)</dt>
        <dd>{props}</dd>
        <dt>Stany (klasy)</dt>
        <dd>{states}</dd>
      </dl>
      <p className='mt-3 flex gap-4'>
        <a className='text-primary underline' href={figma} target='_blank' rel='noreferrer'>
          Figma
        </a>
        <a
          className='text-primary underline'
          href={`${repo}${issue}`}
          target='_blank'
          rel='noreferrer'
        >
          Issue #{issue}
        </a>
      </p>
    </div>
  )
}
