import { useEffect, useState } from 'react'

/** 登記離線用的 service worker；有新版本時讓用戶自己決定何時更新。 */
export function UpdateNotice() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null)

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    let alive = true
    const watch = (r: ServiceWorkerRegistration) => {
      if (alive && r.waiting && navigator.serviceWorker.controller) setWaiting(r.waiting)
      r.addEventListener('updatefound', () => {
        const worker = r.installing
        worker?.addEventListener('statechange', () => {
          if (alive && worker.state === 'installed' && navigator.serviceWorker.controller) setWaiting(worker)
        })
      })
    }
    navigator.serviceWorker.register('./sw.js').then(watch, (e) => console.warn('離線功能未能啟用', e))
    return () => {
      alive = false
    }
  }, [])

  if (!waiting) return null
  const update = () => {
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
    waiting.postMessage('update')
  }
  return (
    <button type="button" className="notice notice-link" onClick={update}>
      有新版本，按這裏更新。學習進度不受影響。
    </button>
  )
}
