import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import LiffGate from './LiffGate'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LiffGate>
      <App />
    </LiffGate>
  </StrictMode>,
)
