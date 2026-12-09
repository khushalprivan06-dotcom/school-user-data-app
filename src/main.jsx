import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const savedTheme = window.localStorage.getItem('sunrise-academy-theme')
document.documentElement.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light'

const redirectPath = window.sessionStorage.getItem('sunrise-academy-spa-redirect')
if (redirectPath) {
  window.sessionStorage.removeItem('sunrise-academy-spa-redirect')
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  window.history.replaceState(null, '', `${basePath}${redirectPath}`)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
