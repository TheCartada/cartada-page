import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// O index.html traz conteúdo estático (SEO/sem JS) dentro de #root;
// o app assume a partir daqui.
const rootElement = document.getElementById('root')!
rootElement.replaceChildren()

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
