import type { Contrast } from './types.ts'
import { normalize } from './text.ts'

export type Verdict = 'correct' | 'almost' | 'wrong'

/** 一處字母差異。index 是在各自（正規化後）字串中的位置。 */
export type Edit = {
  kind: 'replace' | 'missing' | 'extra'
  expectedIndex: number
  givenIndex: number
}

export type GradeResult = {
  verdict: Verdict
  /** 最接近的標準答案（正規化後）和作答，用來並排顯示。 */
  expected: string
  given: string
  edit?: Edit
  reason?: 'contrast' | 'otherWord'
  /** 聽寫練習：第二次才打對。 */
  retried?: boolean
}

/** 剛好相差一個字母時回傳位置，否則 undefined。 */
export function singleEdit(expected: string, given: string): Edit | undefined {
  const diff = given.length - expected.length
  if (Math.abs(diff) > 1 || expected === given) return undefined
  let i = 0
  while (i < expected.length && i < given.length && expected[i] === given[i]) i++
  const at = { expectedIndex: i, givenIndex: i }
  if (diff === 0 && expected.slice(i + 1) === given.slice(i + 1)) {
    return { kind: 'replace', ...at }
  }
  if (diff === -1 && expected.slice(i + 1) === given.slice(i)) {
    return { kind: 'missing', ...at }
  }
  if (diff === 1 && expected.slice(i) === given.slice(i + 1)) {
    return { kind: 'extra', ...at }
  }
  return undefined
}

/** 把答案某一處的 from 換成 to，是否就等於作答？from 為空字串時代表插入。 */
function swapsTo(expected: string, given: string, from: string, to: string): boolean {
  for (let i = 0; i <= expected.length - from.length; i++) {
    if (!expected.startsWith(from, i)) continue
    if (expected.slice(0, i) + to + expected.slice(i + from.length) === given) return true
  }
  return false
}

export const isContrastError = (
  expected: string,
  given: string,
  contrasts: Contrast[],
): boolean =>
  expected !== given &&
  contrasts.some(([a, b]) => swapsTo(expected, given, a, b) || swapsTo(expected, given, b, a))

/** 錯的那個詞本身是另一個教過的詞，例如 kami 打成 kamu。 */
function hitsOtherWord(expected: string, given: string, known: ReadonlySet<string>): boolean {
  const e = expected.split(' ')
  const g = given.split(' ')
  return e.length === g.length && g.some((t, i) => t !== e[i] && known.has(t))
}

export function gradeTyped(
  input: string,
  answers: string[],
  contrasts: Contrast[] = [],
  known: ReadonlySet<string> = new Set(),
): GradeResult {
  const given = normalize(input)
  const list = answers.map(normalize)
  const first = list[0] ?? ''
  const exact = list.find((a) => a === given)
  if (exact !== undefined) return { verdict: 'correct', expected: exact, given }

  const contrast = list.find((a) => isContrastError(a, given, contrasts))
  if (contrast !== undefined) {
    return {
      verdict: 'wrong',
      expected: contrast,
      given,
      edit: singleEdit(contrast, given),
      reason: 'contrast',
    }
  }
  for (const expected of list) {
    const edit = singleEdit(expected, given)
    if (!edit) continue
    return hitsOtherWord(expected, given, known)
      ? { verdict: 'wrong', expected, given, edit, reason: 'otherWord' }
      : { verdict: 'almost', expected, given, edit }
  }
  return { verdict: 'wrong', expected: first, given }
}

/** 選擇題和排序題：只分對錯。 */
export function gradeExact(input: string, answers: string[]): GradeResult {
  const given = normalize(input)
  const list = answers.map(normalize)
  const hit = list.find((a) => a === given)
  return {
    verdict: hit === undefined ? 'wrong' : 'correct',
    expected: hit ?? list[0] ?? '',
    given,
  }
}
