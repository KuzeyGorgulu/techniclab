import { createRoot } from 'react-dom/client'
import App from './App'
import { PreferencesProvider } from './preferences'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-ext-500.css'
import './theme.css'
import './library.css'

createRoot(document.getElementById('root')!).render(
  <PreferencesProvider>
    <App />
  </PreferencesProvider>,
)
