import type { ComponentType } from 'react'
import { AlertDemo } from './demos/AlertDemo'
import { AvatarDemo } from './demos/AvatarDemo'
import { ButtonDemo } from './demos/ButtonDemo'
import { CountBadgeDemo } from './demos/CountBadgeDemo'
import { IconButtonDemo } from './demos/IconButtonDemo'
import { IconDemo } from './demos/IconDemo'
import { MemberTableHeaderDemo } from './demos/MemberTableHeaderDemo'
import { ModalHeaderDemo } from './demos/ModalHeaderDemo'
import { ProgressBarDemo } from './demos/ProgressBarDemo'
import { StatCardDemo } from './demos/StatCardDemo'
import { StatusBadgeDemo } from './demos/StatusBadgeDemo'
import { TextFieldDemo } from './demos/TextFieldDemo'

// Lista komponentów w galerii. Nowy komponent = nowy plik w demos/ i jedna linijka tutaj.
const demos: { name: string; Demo: ComponentType }[] = [
  { name: 'Icon', Demo: IconDemo },
  { name: 'Button', Demo: ButtonDemo },
  { name: 'TextField', Demo: TextFieldDemo },
  { name: 'IconButton', Demo: IconButtonDemo },
  { name: 'ModalHeader', Demo: ModalHeaderDemo },
  { name: 'StatusBadge', Demo: StatusBadgeDemo },
  { name: 'CountBadge', Demo: CountBadgeDemo },
  { name: 'Avatar', Demo: AvatarDemo },
  { name: 'MemberTableHeader', Demo: MemberTableHeaderDemo },
  { name: 'StatCard', Demo: StatCardDemo },
  { name: 'Alert', Demo: AlertDemo },
  { name: 'ProgressBar', Demo: ProgressBarDemo },
]

export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8'>
      <h2 className='text-2xl font-bold'>Komponenty</h2>
      {demos.map(({ name, Demo }) => (
        <article key={name} id={name} className='flex flex-col gap-3'>
          <h3 className='text-lg font-semibold'>{name}</h3>
          <Demo />
        </article>
      ))}
    </section>
  )
}
