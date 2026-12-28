import { useEffect, useState } from 'react'

/** 打開或返回 App 的時刻。主畫面版本可能隔夜仍留在記憶體，返回時要重新計算「今日」。 */
export function useNow(): number {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === 'visible') setNow(Date.now())
    }
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [])
  return now
}
