import { createRoot } from 'react-dom/client'
import '@fontsource/jetbrains-mono/latin-400.css'
import './styles.css'
import { DeploymentPage } from './DeploymentProfile'

createRoot(document.getElementById('root')!).render(<DeploymentPage/>)
