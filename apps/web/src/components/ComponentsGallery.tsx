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

export function ComponentsGallery() {
  return (
    <section className='mx-auto flex max-w-app flex-col gap-6 p-8'>
      <h1>Galeria komponentów</h1>

      <h2>Icon</h2>
      <IconDemo />

      <h2>Button</h2>
      <ButtonDemo />

      <h2>TextField</h2>
      <TextFieldDemo />

      <h2>IconButton</h2>
      <IconButtonDemo />

      <h2>ModalHeader</h2>
      <ModalHeaderDemo />

      <h2>StatusBadge</h2>
      <StatusBadgeDemo />

      <h2>CountBadge</h2>
      <CountBadgeDemo />

      <h2>Avatar</h2>
      <AvatarDemo />

      <h2>MemberTableHeader</h2>
      <MemberTableHeaderDemo />

      <h2>StatCard</h2>
      <StatCardDemo />

      <h2>Alert</h2>
      <AlertDemo />

      <h2>ProgressBar</h2>
      <ProgressBarDemo />
    </section>
  )
}
