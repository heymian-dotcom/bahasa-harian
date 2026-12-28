import { useSyncExternalStore } from 'react'

const subscribe = (fn: () => void) => {
  addEventListener('hashchange', fn)
  return () => removeEventListener('hashchange', fn)
}

/** 用 hash 做路由：靜態網站不需要任何伺服器設定。 */
export const useRoute = (): string[] =>
  useSyncExternalStore(subscribe, () => location.hash).replace(/^#\/?/, '').split('/').filter(Boolean)

export const go = (path: string) => {
  location.hash = `/${path}`
}
