import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import faviconImage from './assets/images/logo.png'
import './styles.css'

const favicon =
  document.querySelector<HTMLLinkElement>('link[rel="icon"]') ??
  document.head.appendChild(document.createElement('link'))

favicon.rel = 'icon'
favicon.type = 'image/png'
favicon.href = faviconImage

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
