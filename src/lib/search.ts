import type { Lesson, Word } from './types.ts'
import { foldForSearch } from './text.ts'

export type SearchEntry =
  | { kind: 'word'; key: string; word: Word; lesson: Lesson }
  | { kind: 'grammar'; key: string; lesson: Lesson }

export const entriesOf = (lessons: readonly Lesson[]): SearchEntry[] =>
  lessons.flatMap((lesson) => [
    ...lesson.words.map((word): SearchEntry => ({ kind: 'word', key: `w:${word.id}`, word, lesson })),
    { kind: 'grammar', key: `g:${lesson.id}`, lesson } satisfies SearchEntry,
  ])

/** 可搜尋的文字，由最重要排到最次要。 */
const fields = (e: SearchEntry): (string | undefined)[] =>
  e.kind === 'word'
    ? [e.word.text, e.word.informal, e.word.root, e.word.yue, e.word.en, e.word.example.id, e.word.example.yue]
    : [
        e.lesson.grammar.point,
        ...(e.lesson.forms ?? []).map((f) => f.text),
        e.lesson.grammar.explain,
        ...e.lesson.grammar.examples.flatMap((x) => [x.id, x.yue]),
      ]

/** 分數愈細愈先：完全相同 → 開頭 → 整個詞 → 任何位置；再按欄位次序。 */
function score(entry: SearchEntry, query: string): number | undefined {
  let best: number | undefined
  fields(entry).forEach((field, i) => {
    if (!field) return
    const text = foldForSearch(field)
    const pos = text.indexOf(query)
    if (pos < 0) return
    const wholeWord = text.split(/[\s,;，；、（）()…／/]+/).includes(query)
    const rank = (text === query ? 0 : pos === 0 ? 10 : wholeWord ? 20 : 30) + i
    if (best === undefined || rank < best) best = rank
  })
  return best
}

/** 支援印尼語、中文、英文；沒有輸入就全部列出。 */
export function search(entries: readonly SearchEntry[], query: string): SearchEntry[] {
  const q = foldForSearch(query)
  if (!q) return [...entries]
  return entries
    .flatMap((entry) => {
      const s = score(entry, q)
      return s === undefined ? [] : [{ entry, s }]
    })
    .sort((a, b) => a.s - b.s)
    .map(({ entry }) => entry)
}
