import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import fontu z https://fontsource.org
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) throw new Error('Brak elementu #root w index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
