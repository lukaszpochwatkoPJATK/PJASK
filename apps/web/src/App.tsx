import { useState } from 'react'
import { Button } from './components/ui/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-8 text-slate-900'>
      <div className='text-center'>
        <h1 className='text-4xl font-bold'>Get started</h1>
        <p className='mt-2 text-slate-600'>
          Edit <code className='rounded bg-slate-200 px-1'>src/App.tsx</code> and save to test Hot
          Reload
        </p>
      </div>
      <button
        type='button'
        className='rounded-lg bg-primary px-4 py-2 font-semibold text-white shadow hover:opacity-90 font-display'
        onClick={() => setCount((c) => c + 1)}
      >
        Count is {count}
      </button>

      <Button
        onClick={() => {
          console.log('testing')
        }}
        className='text-white'
      >
        Zapisz
      </Button>
      <Button variant='secondary'>Anuluj</Button>
      <Button variant='ghost' size='sm'>
        Więcej
      </Button>
      <Button variant='danger' disabled>
        Usuń
      </Button>
      <Button size='lg' className='w-full text-yellow-50'>
        Kup teraz
      </Button>
    </main>
  )
}

export default App
