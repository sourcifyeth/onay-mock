// The first page of the mock: the list of its views.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { IndexPage } from './components/IndexPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IndexPage />
  </StrictMode>,
)
