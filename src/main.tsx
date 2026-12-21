import { hydrateRoot, createRoot } from 'react-dom/client'
import '@fontsource/bodoni-moda/latin-400.css'
import '@fontsource/bodoni-moda/latin-400-italic.css'
import '@fontsource/source-serif-4/latin-400.css'
import App from './App'
import './styles.css'
const root = document.getElementById('root')!
const lang = document.documentElement.lang === 'en' ? 'en' : 'es'
if (root.querySelector('main')) hydrateRoot(root, <App lang={lang} />)
else createRoot(root).render(<App lang={lang} />)
