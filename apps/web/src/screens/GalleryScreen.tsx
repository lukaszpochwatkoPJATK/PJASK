import { ComponentsGallery } from '../components/ComponentsGallery'
import { TokensGallery } from '../components/TokensGallery'

export function GalleryScreen() {
  return (
    <main className='min-h-screen'>
      <TokensGallery />
      <ComponentsGallery />
    </main>
  )
}
