/** 全站只登記一次，從聽寫連結打開或離開「今日」時也能收到更新。 */
type Phase = 'idle' | 'checking' | 'installing' | 'waiting' | 'current' | 'failed' | 'unsupported'
type Status = { phase: Phase; audio: string }

let registration: ServiceWorkerRegistration | undefined
let status: Status = { phase: 'idle', audio: '' }
const listeners = new Set<() => void>()

export function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

export const snapshot = () => status

function publish(phase: Phase, audio = status.audio) {
  status = { phase, audio }
  for (const fn of listeners) fn()
}

function cacheAudio() {
  registration?.active?.postMessage('cache-audio')
}

function watchWorker() {
  const worker = registration?.installing
  if (registration?.waiting) publish('waiting')
  if (!worker) return
  if (registration?.active) publish('installing')
  worker.addEventListener('statechange', () => {
    if (worker.state === 'installed' && registration?.active) publish('waiting')
    if (worker.state === 'redundant' && worker !== registration?.active) publish('failed')
    if (worker.state === 'activated') {
      publish('idle')
      cacheAudio()
    }
  })
}

async function register() {
  try {
    registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    registration.addEventListener('updatefound', watchWorker)
    watchWorker()
    if (registration.active) cacheAudio()
  } catch {
    publish('failed')
  }
}

export function registerUpdates() {
  // 部分私密瀏覽設定會拒絕存取 serviceWorker。仍可直接播放網上的音檔。
  try {
    if (!import.meta.env.PROD || !navigator.serviceWorker) return publish('unsupported')
  } catch {
    return publish('unsupported')
  }
  navigator.serviceWorker.addEventListener('message', ({ data }) => {
    if (data?.type !== 'audio-cache') return
    const { saved, total, done } = data
    const audio = saved === total ? '聽寫音檔已可離線使用'
      : done ? '部分音檔未下載，請連網檢查更新'
      : `下載聽寫音檔 ${saved}／${total}`
    publish(status.phase, audio)
  })
  void register()
  // 主畫面 App 從背景回來不一定重新載入網頁。
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && registration && !registration.waiting) {
      void registration.update().catch(() => {})
    }
  })
  window.addEventListener('online', cacheAudio)
}

export async function checkForUpdate() {
  if (status.phase === 'unsupported') {
    location.reload()
    return
  }
  if (registration?.waiting) {
    publish('installing')
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
    registration.waiting.postMessage('update')
    return
  }
  publish('checking')
  try {
    if (!registration) await register()
    if (!registration || !navigator.onLine) return publish('failed')
    await registration.update()
    if (registration.waiting) publish('waiting')
    else if (registration.installing) publish('installing')
    else {
      publish('current')
      cacheAudio()
    }
  } catch {
    publish('failed')
  }
}
