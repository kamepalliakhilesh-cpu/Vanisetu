import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { MotionProvider } from './components/MotionProvider'
import { isNativeApp, platformName } from './lib/platform'
import { loadPrefs } from './lib/storage'
import './styles.css'

if (isNativeApp()) {
  document.documentElement.classList.add('native-app')
  document.documentElement.dataset.platform = platformName()
}

const initialPrefs = loadPrefs()
document.documentElement.dataset.theme = initialPrefs.theme

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionProvider>
      <App />
    </MotionProvider>
  </StrictMode>,
)
