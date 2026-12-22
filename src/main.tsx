/// <reference types="vite/client" />
import { createRoot, hydrateRoot } from 'react-dom/client'
import './fonts.css'
import App from './App'
import './styles.css'
// Vite serves its HTML fallback for english.html during development. Production
// uses prerendered documents, whose language and markup must stay identical.
const lang = import.meta.env.DEV
  ? (location.pathname.endsWith('/english.html') ? 'en' : 'es')
  : (document.documentElement.lang === 'en' ? 'en' : 'es')
document.documentElement.lang = lang
const root = document.getElementById('root')!
if (import.meta.env.DEV) createRoot(root).render(<App initialLang={lang}/> )
else hydrateRoot(root, <App initialLang={lang}/> )
