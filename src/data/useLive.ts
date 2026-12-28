import { liveQuery } from 'dexie'
import { useEffect, useState } from 'react'

/** 訂閱 Dexie 查詢；資料未到時回傳 undefined。 */
export function useLive<T>(query: () => Promise<T>, deps: unknown[] = []): T | undefined {
  const [value, setValue] = useState<T>()
  useEffect(() => {
    const sub = liveQuery(query).subscribe({ next: setValue, error: console.error })
    return () => sub.unsubscribe()
  }, deps)
  return value
}
