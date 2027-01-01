/** 背單詞的詞庫、設定和記錄。 */
import { lessons, mainLessons, wordById } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import {
  addWordResult, isWeak, looksLike, pickRound, pickSimilar, readWordStats, type Outcome,
} from '../../lib/drill.ts'
import { cardId } from '../../lib/srs.ts'
import type { Word } from '../../lib/types.ts'

export const MODES = [['card', '詞卡'], ['choice', '選擇'], ['spell', '串字']] as const
export const SCOPES = [['learned', '學過的'], ['weak', '常錯'], ['similar', '相似詞'], ['all', '全部']] as const
export type Mode = (typeof MODES)[number][0]
export type Scope = (typeof SCOPES)[number][0]
export type Settings = { mode: Mode; scope: Scope }

export const labelOf = (list: readonly (readonly [string, string])[], value: string) =>
  list.find(([v]) => v === value)?.[1] ?? ''

const ROUND = 10
const SETTINGS = 'words.settings'

/** start：由「今日」的「常錯的詞」或「相似詞」直接進入；「背單詞」就只記住學過的或全部。 */
export function loadSettings(start: string): Settings {
  let saved = ''
  try {
    saved = localStorage.getItem(SETTINGS) ?? ''
  } catch { /* 私密瀏覽不容許儲存，仍可練習。 */ }
  const [mode, scope] = saved.split(',')
  return {
    mode: MODES.find(([m]) => m === mode)?.[0] ?? 'card',
    scope: SCOPES.find(([s]) => s === start)?.[0] ?? (scope === 'all' ? 'all' : 'learned'),
  }
}
export function saveSettings({ mode, scope }: Settings) {
  try {
    localStorage.setItem(SETTINGS, `${mode},${scope}`)
  } catch { /* 同上 */ }
}

export const allWords: Word[] = lessons.flatMap((l) => l.words)
const mainWords = mainLessons.flatMap((l) => l.words)

const cache = new Map<string, Word[]>()
/** 和這個詞相似的詞，按課程次序。 */
export function similarTo(word: Word): Word[] {
  let found = cache.get(word.id)
  if (!found) cache.set(word.id, (found = allWords.filter((w) => w.id !== word.id && looksLike(word, w))))
  return found
}
const similarIds = (id: string) => {
  const word = wordById(id)?.word
  return word ? similarTo(word).map((w) => w.id) : []
}

/** 記錄放在 meta，會跟備份匯出；不影響每日複習的排程。 */
const STATS = 'words.stats'
const loadStats = async () => readWordStats((await db.meta.get(STATS))?.value)

export async function saveWordResult(id: string, outcome: Outcome, now = Date.now()) {
  await db.transaction('rw', db.meta, db.cards, async () => {
    const lapsed = ((await db.cards.get(cardId('word', id)))?.fsrs.lapses ?? 0) > 0
    const stats = addWordResult(await loadStats(), id, outcome, now, lapsed)
    await db.meta.put({ key: STATS, value: JSON.stringify(stats) })
  })
}

const loadWeak = async () => {
  const [stats, cards] = await Promise.all([
    loadStats(),
    db.cards.filter((c) => c.kind === 'word' && c.fsrs.lapses > 0).toArray(),
  ])
  const lapsed = new Set(cards.map((c) => c.ref))
  return { stats, weak: new Set(allWords.flatMap((w) => (isWeak(stats, w.id, lapsed) ? [w.id] : []))) }
}
export const countWeak = async () => (await loadWeak()).weak.size

export type Round = { ids: string[]; tries: Record<string, number> }

export async function loadRound(scope: Scope): Promise<Round> {
  const { stats, weak } = await loadWeak()
  const done = new Set(await db.lessons.filter((l) => l.completedAt !== undefined).primaryKeys())
  const learned = lessons.filter((l) => done.has(l.id)).flatMap((l) => l.words)
  const pick = () => {
    if (scope === 'weak') {
      const wrongs = (id: string) => stats[id]?.[1] ?? 1
      return [...weak].sort((a, b) => wrongs(b) - wrongs(a)).slice(0, ROUND)
    }
    if (scope === 'similar') {
      // 學過的詞裏未有相似的，就用全部詞。
      const known = learned.filter((w) => similarTo(w).length > 0)
      const from = known.length ? known : mainWords.filter((w) => similarTo(w).length > 0)
      return pickSimilar(from.map((w) => w.id), stats, similarIds, ROUND)
    }
    return pickRound((scope === 'all' ? mainWords : learned).map((w) => w.id), stats, weak, ROUND)
  }
  const ids = pick()
  return { ids, tries: Object.fromEntries(ids.map((id) => [id, stats[id]?.[0] ?? 0])) }
}
