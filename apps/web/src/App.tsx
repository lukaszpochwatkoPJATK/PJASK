import { ComponentsGallery } from './components/ComponentsGallery'

function App() {
  return (
    <main className='mx-auto flex min-h-screen max-w-5xl flex-col gap-10 p-8'>
      <header>
        <h1 className='text-4xl font-bold'>PJASK: design system</h1>
        <p className='mt-2 opacity-70'>Galeria tokenów i komponentów z Figmy.</p>
      </header>
      <ComponentsGallery />
    </main>
  )
}

export default App
