import { useSyncExternalStore } from 'react'
import { isChoosable, type Pace } from '../../lib/pace.ts'

/** 聽寫語速只是這部裝置的喜好，不屬於學習進度。 */
const KEY = 'dictation.pace'
type Choice = Exclude<Pace, 'extraSlow'>

const load = (): Choice => {
  try {
    const saved = localStorage.getItem(KEY)
    return isChoosable(saved) ? saved : 'slow'
  } catch {
    return 'slow'
  }
}

let current = load()
const listeners = new Set<() => void>()

export const currentPace = () => current

export function choosePace(pace: Choice) {
  current = pace
  try {
    localStorage.setItem(KEY, pace)
  } catch { /* 私密瀏覽：今次有效就可以 */ }
  for (const fn of listeners) fn()
}

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

export const usePace = () => useSyncExternalStore(subscribe, currentPace)
