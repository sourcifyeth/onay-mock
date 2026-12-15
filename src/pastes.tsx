// The requests to paste into the app: one test request for each of several chains.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PastesPage } from './components/PastesPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PastesPage />
  </StrictMode>,
)
