/** 聽寫的純邏輯：逐詞對照、提示、填漏字和揀意思的出題、練習記錄。 */
import { normalize } from './text.ts'

export type WordMark = {
  state: 'ok' | 'near' | 'wrong' | 'missing' | 'extra'
  /** 正確的詞（多打的詞沒有）。 */
  expected?: string
  given?: string
}

const words = (s: string) => normalize(s).split(' ').filter(Boolean)

/** 兩個詞差幾多個字母。 */
export function letterDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      const swap = (row[j - 1] as number) + (a[i - 1] === b[j - 1] ? 0 : 1)
      next.push(Math.min(swap, (row[j] as number) + 1, (next[j - 1] as number) + 1))
    }
    row = next
  }
  return row[b.length] as number
}

const pairCost = (a: string, b: string) =>
  a === b ? 0 : 0.5 + (1.4 * letterDistance(a, b)) / Math.max(a.length, b.length)

/** 逐詞對照，令用戶知道錯在哪一個詞，而不是整句打回頭。 */
export function markWords(expected: string, given: string): WordMark[] {
  const e = words(expected)
  const g = words(given)
  const cost = [...Array(e.length + 1)].map(() => Array<number>(g.length + 1).fill(0))
  const at = (i: number, j: number) => cost[i]?.[j] ?? Infinity
  for (let i = 0; i <= e.length; i++) {
    for (let j = 0; j <= g.length; j++) {
      if (i === 0 && j === 0) continue
      ;(cost[i] as number[])[j] = Math.min(
        at(i - 1, j) + 1,
        at(i, j - 1) + 1,
        i && j ? at(i - 1, j - 1) + pairCost(e[i - 1] as string, g[j - 1] as string) : Infinity,
      )
    }
  }
  const out: WordMark[] = []
  let i = e.length
  let j = g.length
  while (i > 0 || j > 0) {
    const a = e[i - 1]
    const b = g[j - 1]
    if (a !== undefined && b !== undefined && Math.abs(at(i, j) - at(i - 1, j - 1) - pairCost(a, b)) < 1e-9) {
      const state = a === b ? 'ok' : letterDistance(a, b) === 1 ? 'near' : 'wrong'
      out.push({ state, expected: a, given: b })
      i--
      j--
    } else if (a !== undefined && Math.abs(at(i, j) - at(i - 1, j) - 1) < 1e-9) {
      out.push({ state: 'missing', expected: a })
      i--
    } else {
      out.push({ state: 'extra', given: b })
      j--
    }
  }
  return out.reverse()
}

/** 提示：每個詞的第一個字母和長短。 */
export const firstLetters = (text: string): string =>
  text.replace(/\p{L}+/gu, (w) => w.charAt(0) + '·'.repeat(w.length - 1))

/** 同一題每次都出同一個空格和選項，所以用題號算，不用亂數。 */
const seedOf = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

export type Cloze = { before: string; answer: string; after: string }

/** 填漏字：優先抽本課新詞，沒有就抽最長的詞。 */
export function clozeOf(id: string, text: string, fresh: ReadonlySet<string>): Cloze {
  const all = [...text.matchAll(/\p{L}+(?:-\p{L}+)*/gu)].map((m) => ({ word: m[0], at: m.index }))
  const taught = all.filter((t) => fresh.has(normalize(t.word)))
  const longest = Math.max(...all.map((t) => t.word.length))
  const pool = taught.length ? taught : all.filter((t) => t.word.length === longest)
  const pick = pool[seedOf(id) % pool.length] as { word: string; at: number }
  return { before: text.slice(0, pick.at), answer: pick.word, after: text.slice(pick.at + pick.word.length) }
}

/** 揀意思：干擾項取自前後幾題，程度和題材都相近。 */
export function meaningOptions(list: readonly { id: string; yue: string }[], index: number): string[] {
  const own = list[index]
  if (!own) return []
  const near: string[] = []
  for (let d = 1; near.length < 2 && d < list.length; d++) {
    for (const x of [list[index + d], list[index - d]]) {
      if (x && x.yue !== own.yue && !near.includes(x.yue) && near.length < 2) near.push(x.yue)
    }
  }
  const at = seedOf(own.id) % (near.length + 1)
  return [...near.slice(0, at), own.yue, ...near.slice(at)]
}

/** 練習記錄：題號 → [做過幾次, 最近一次的結果, 時間]。 */
export type Stats = Record<string, [tries: number, last: 0 | 1 | 2, at: number]>

const LAST = { correct: 0, almost: 1, wrong: 2 } as const

export function readStats(raw: unknown): Stats {
  if (typeof raw !== 'string') return {}
  try {
    const data = JSON.parse(raw) as unknown
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {}
    return Object.fromEntries(
      Object.entries(data).filter(([, v]) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite)),
    ) as Stats
  } catch {
    return {}
  }
}

export const addResult = (stats: Stats, id: string, verdict: keyof typeof LAST, now: number): Stats => ({
  ...stats,
  [id]: [(stats[id]?.[0] ?? 0) + 1, LAST[verdict], now],
})

export const needsRetry = (stats: Stats, id: string): boolean => stats[id]?.[1] === 2
