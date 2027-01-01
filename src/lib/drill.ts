/** 背單詞的純邏輯：相似詞、選項、一輪的次序、常錯記錄。 */
import { singleEdit } from './grade.ts'
import { shuffle } from './shuffle.ts'
import { normalize } from './text.ts'
import type { Word } from './types.ts'

const MIN_LETTERS = 4

/** 兩個字母對調，例如 marah／ramah、beras／besar。 */
function swapped(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  const at = [...a].flatMap((c, i) => (c === b[i] ? [] : [i]))
  const [i, j] = at as [number, number]
  return at.length === 2 && a[i] === b[j] && a[j] === b[i]
}

/** 意思拆成小塊，去掉括號內的說明：「已經、咗」和「已經（正式）」算同義。 */
const senses = (w: Word): string[] =>
  w.yue.replace(/（[^）]*）/g, '').split(/[；、，／\s]+/).filter(Boolean)
export const sameMeaning = (a: Word, b: Word): boolean => {
  const own = new Set(senses(a))
  return senses(b).some((s) => own.has(s))
}

/** 只差一個字母或兩個字母對調，而意思不同。太短的詞幾乎全部相似，不算。 */
export function looksLike(a: Word, b: Word): boolean {
  const x = normalize(a.text)
  const y = normalize(b.text)
  if (Math.min(x.length, y.length) < MIN_LETTERS || Math.abs(x.length - y.length) > 1) return false
  return (singleEdit(x, y) !== undefined || swapped(x, y)) && !sameMeaning(a, b)
}

/** word 裏和 other 不同的字母位置，用來標示。 */
export function differentLetters(word: string, other: string): Set<number> {
  const a = word.toLowerCase()
  const b = other.toLowerCase()
  if (a.length === b.length) return new Set([...a].flatMap((c, i) => (c === b[i] ? [] : [i])))
  const edit = singleEdit(a, b)
  return new Set(edit?.kind === 'missing' ? [edit.expectedIndex] : [])
}

/** 選擇題：相似詞優先做干擾項，其次是同詞性的詞。不會出現兩個都對的選項。 */
export function choicesFor(
  word: Word, similar: readonly Word[], pool: readonly Word[], random?: () => number, size = 4,
): Word[] {
  const out = [word]
  const rest = pool.filter((w) => w.pos === word.pos)
  for (const w of [...shuffle(similar, random), ...shuffle(rest, random), ...shuffle(pool, random)]) {
    if (out.length === size) break
    if (!out.some((o) => o.id === w.id || sameMeaning(o, w))) out.push(w)
  }
  return shuffle(out, random)
}

/** 詞 id → [練過幾次, 錯過幾次, 連續答對幾次, 最近一次的時間]。 */
export type WordStats = Record<string, [tries: number, wrongs: number, streak: number, at: number]>
export type Outcome = 'right' | 'hard' | 'wrong'

export const STREAK_TO_CLEAR = 3

export function readWordStats(raw: unknown): WordStats {
  if (typeof raw !== 'string') return {}
  try {
    const data = JSON.parse(raw) as unknown
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {}
    return Object.fromEntries(
      Object.entries(data).filter(([, v]) => Array.isArray(v) && v.length === 4 && v.every(Number.isFinite)),
    ) as WordStats
  } catch {
    return {}
  }
}

/** lapsed：加入這個功能之前，在每日複習裏忘記過。 */
export function addWordResult(stats: WordStats, id: string, outcome: Outcome, now: number, lapsed = false): WordStats {
  const [tries, wrongs, streak] = stats[id] ?? [0, lapsed ? 1 : 0, 0]
  return {
    ...stats,
    [id]: [tries + 1, wrongs + (outcome === 'wrong' ? 1 : 0), outcome === 'right' ? streak + 1 : 0, now],
  }
}

export function isWeak(stats: WordStats, id: string, lapsed: ReadonlySet<string> = new Set()): boolean {
  const s = stats[id]
  return s ? s[1] > 0 && s[2] < STREAK_TO_CLEAR : lapsed.has(id)
}

const MAX_WEAK = 4

/** 一輪的詞：先放幾個常錯的，再放未練過的（按課程次序），最後是最久沒練的。 */
export function pickRound(ids: readonly string[], stats: WordStats, weak: ReadonlySet<string>, size: number): string[] {
  const at = (id: string) => stats[id]?.[3] ?? 0
  const oldest = [...ids].sort((a, b) => at(a) - at(b))
  return [...new Set([
    ...oldest.filter((id) => weak.has(id)).slice(0, MAX_WEAK),
    ...ids.filter((id) => !stats[id]),
    ...oldest,
  ])].slice(0, size)
}

/** 相似詞要連着出才分得清：由最久沒練的詞開始，把和它相似的一併帶入。 */
export function pickSimilar(
  ids: readonly string[], stats: WordStats, similar: (id: string) => readonly string[], size: number, random?: () => number,
): string[] {
  const at = (id: string) => stats[id]?.[3] ?? 0
  const out = new Set<string>()
  for (const id of shuffle(ids, random).sort((a, b) => at(a) - at(b))) {
    if (out.size >= size) break
    for (const x of [id, ...similar(id).slice(0, 2)]) out.add(x)
  }
  return [...out].slice(0, size)
}

/** left：還要答對幾次才離開這一輪。 */
export type Turn = { id: string; left: number; repeat: boolean }

/** 答錯隔 3 張再問，之後要答對 2 次；「有點難」多問一次。 */
export function afterAnswer(queue: readonly Turn[], outcome: Outcome): Turn[] {
  const [turn, ...rest] = queue
  if (!turn) return []
  const left = outcome === 'wrong' ? 2 : outcome === 'hard' ? 1 : turn.left - 1
  if (left < 1) return rest
  const gap = outcome === 'wrong' ? 3 : 5
  return [...rest.slice(0, gap), { id: turn.id, left, repeat: true }, ...rest.slice(gap)]
}
