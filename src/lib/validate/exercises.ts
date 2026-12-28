import type { Contrast, Exercise, PairEntry, PairOption } from '../types.ts'
import { isContrastError } from '../grade.ts'
import { normalize, stripMarks } from '../text.ts'
import type { Problem } from './shape.ts'

export const BLANK = '___'

const hasDuplicate = (list: string[]) => new Set(list.map(normalize)).size !== list.length

export const pairKey = (options: PairOption[]): string =>
  options.map((o) => normalize(o.text)).sort().join('/')

export const pairKeys = (pairs: PairEntry[]): Set<string> =>
  new Set(pairs.map((p) => pairKey([p.a, p.b])))

/** 題目裏必須是「已教」的印尼語句子；minimalPair 用真詞但不要求已教。 */
export function taughtTexts(x: Exercise): { path: string; text: string }[] {
  switch (x.type) {
    case 'minimalPair':
      return []
    case 'dictation':
    case 'speak':
      return [{ path: 'text', text: x.text }]
    case 'order':
    case 'translate':
      return [{ path: 'answer', text: x.answer }]
    case 'fill': {
      const filled = stripMarks(x.sentence.replace(BLANK, x.answer))
      // 空格在詞的中間（P/B、ny/n）時，選項是字母，不是詞。
      const options = /\p{L}___|___\p{L}/u.test(x.sentence) ? [] : (x.options ?? [])
      return [
        { path: 'sentence', text: filled },
        ...options.map((text) => ({ path: 'options', text })),
      ]
    }
  }
}

/** 題目本身是否自洽：答案在選項內、排序詞合得上答案等。 */
export function exerciseProblems(
  x: Exercise,
  path: string,
  bank: Set<string>,
  contrasts: Contrast[],
): Problem[] {
  const out: Problem[] = []
  const add = (key: string, message: string) => out.push({ path: `${path}.${key}`, message })
  const answer = x.type === 'dictation' || x.type === 'speak' ? x.text : x.answer

  if ('accept' in x && x.accept) {
    if (hasDuplicate([answer, ...x.accept])) add('accept', '和標準答案或彼此重複')
  }
  switch (x.type) {
    case 'minimalPair': {
      const texts = x.options.map((o) => o.text)
      if (!texts.includes(x.answer)) add('answer', `答案「${x.answer}」不在選項內`)
      if (hasDuplicate(texts)) add('options', '選項重複')
      if (!bank.has(pairKey(x.options))) add('options', '這組詞不在 content/pairs.json')
      const [a, b] = texts.map(normalize)
      if (a && b && !isContrastError(a, b, contrasts)) {
        add('options', '兩個詞的分別不屬於本課 contrasts')
      }
      break
    }
    case 'order':
      if (sortedWords(x.tokens.join(' ')) !== sortedWords(x.answer)) {
        add('tokens', '重新排列後砌不出答案')
      }
      for (const alt of x.accept ?? []) {
        if (sortedWords(alt) !== sortedWords(x.answer)) add('accept', `「${alt}」用詞和 tokens 不同`)
      }
      break
    case 'fill':
      if (x.sentence.split(BLANK).length !== 2) add('sentence', `必須剛好有一個 ${BLANK}`)
      if (x.options) {
        // ê/é 選擇題的分別正在標音，所以用原文比較。
        if (!x.options.includes(x.answer)) add('answer', `答案「${x.answer}」不在選項內`)
        if (new Set(x.options).size !== x.options.length) add('options', '選項重複')
        const extra = (x.accept ?? []).find((a) => x.options?.includes(a))
        if (extra) add('options', `「${extra}」也可接受，令選擇題有多於一個答案`)
      }
      break
    default:
  }
  return out
}

/** tokens 可以是多字詞，所以拆到單字再比較。 */
const sortedWords = (s: string) => normalize(s).split(' ').sort().join(' ')
