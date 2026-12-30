import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { AudioProvider } from './features/audio/AudioProvider.tsx'
import { registerUpdates } from './features/today/updates.ts'
import './ui/base.css'
import './ui/pages.css'
import './ui/player.css'
import './ui/exercises.css'

if (location.pathname.endsWith('/dictation.html')) history.replaceState(null, '', './#/dictation')
registerUpdates()

// 請瀏覽器不要因為空間不足而清走學習進度。
void navigator.storage?.persist?.()

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <AudioProvider>
      <App />
    </AudioProvider>
  </StrictMode>,
)
