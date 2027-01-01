/** 聽寫練習的題庫、設定和記錄。 */
import { lessons } from '../../data/content.ts'
import { addResult, needsRetry, readStats, type Stats } from '../../lib/dictation.ts'
import type { Verdict } from '../../lib/grade.ts'
import type { DictationExercise, Lesson } from '../../lib/types.ts'
import { db } from '../../data/db.ts'

export type Prompt = { lesson: Lesson; exercise: DictationExercise }

export const prompts: Prompt[] = lessons.flatMap((lesson) =>
  [...lesson.exercises, ...(lesson.journalistTask?.exercises ?? [])].flatMap((exercise) =>
    exercise.type === 'dictation' ? [{ lesson, exercise }] : [],
  ),
)

export const MODES = [['full', '整句'], ['gap', '填漏字'], ['meaning', '揀意思']] as const
export const SCOPES = [['all', '全部'], ['learned', '學過的課'], ['retry', '做錯的']] as const
export type Mode = (typeof MODES)[number][0]
export type Scope = (typeof SCOPES)[number][0]
export type Settings = { mode: Mode; scope: Scope }

const SETTINGS = 'dictation.settings'
/** 舊版已經用這個鍵記住「全部」做到第幾題，不可改名。 */
const POSITION = 'dictation.practice'

/** 私密瀏覽不容許儲存，仍可練習。 */
const read = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch { /* 同上 */ }
}

export function loadSettings(): Settings {
  const [mode, scope] = (read(SETTINGS) ?? '').split(',')
  return {
    mode: MODES.find(([m]) => m === mode)?.[0] ?? 'full',
    scope: SCOPES.find(([s]) => s === scope)?.[0] ?? 'all',
  }
}
export const saveSettings = ({ mode, scope }: Settings) => write(SETTINGS, `${mode},${scope}`)

const positionKey = (scope: Scope) => (scope === 'all' ? POSITION : `${POSITION}.${scope}`)
export const savePosition = (scope: Scope, id: string) => write(positionKey(scope), id)
export const loadPosition = (scope: Scope, list: readonly Prompt[]): number =>
  Math.max(0, list.findIndex((p) => p.exercise.id === read(positionKey(scope))))

/** 記錄放在 meta，所以會跟備份一起匯出；資料庫版本不變，舊版 App 也讀得到其餘進度。 */
const STATS = 'dictation.stats'
export const loadStats = async (): Promise<Stats> => readStats((await db.meta.get(STATS))?.value)

export async function saveResult(id: string, verdict: Verdict, now = Date.now()) {
  await db.transaction('rw', db.meta, async () => {
    const stats = addResult(readStats((await db.meta.get(STATS))?.value), id, verdict, now)
    await db.meta.put({ key: STATS, value: JSON.stringify(stats) })
  })
}

export async function promptsIn(scope: Scope): Promise<Prompt[]> {
  if (scope === 'all') return prompts
  if (scope === 'retry') {
    const stats = await loadStats()
    return prompts.filter((p) => needsRetry(stats, p.exercise.id))
  }
  const done = new Set(await db.lessons.filter((l) => l.completedAt !== undefined).primaryKeys())
  return prompts.filter((p) => done.has(p.lesson.id))
}
