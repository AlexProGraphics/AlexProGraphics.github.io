import { hydrateRoot } from 'react-dom/client'
import './fonts.css'
import App from './App'
import './styles.css'
const lang = document.documentElement.lang === 'en' ? 'en' : 'es'
hydrateRoot(document.getElementById('root')!, <App initialLang={lang}/> )
