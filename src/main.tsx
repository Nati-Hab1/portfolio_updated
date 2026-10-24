import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// global styles first, so component styles can build on them
import './styles/tokens.css'
import './styles/base.css'
import App from './App'
import { runLoader } from './lib/loader'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// once React has painted the first frame, start tracking what's left to load
requestAnimationFrame(() => runLoader())
