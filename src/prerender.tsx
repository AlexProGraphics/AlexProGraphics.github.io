import { renderToString } from 'react-dom/server'
import App from './App'
export function render(lang: 'es' | 'en') { return renderToString(<App initialLang={lang}/>) }
