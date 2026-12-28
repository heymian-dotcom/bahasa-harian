import type { Form, NameEntry, Word } from './types.ts'
import { capitalize, hasE, isCapitalized, mapTokens, tokenize } from './text.ts'

type Entry = Pick<Form, 'text' | 'pron'>

/** 已教詞庫：小寫詞 → 標音（沒有 e 的詞，標音等於拼寫）。 */
export type Lexicon = {
  tokens: Map<string, string>
  names: Map<string, string>
  prefixes: Map<string, string>
  suffixes: Map<string, string>
}

export const emptyLexicon = (names: NameEntry[] = []): Lexicon => {
  const lex: Lexicon = {
    tokens: new Map(),
    names: new Map(),
    prefixes: new Map(),
    suffixes: new Map(),
  }
  for (const n of names) addPairs(lex.names, n)
  return lex
}

function addPairs(map: Map<string, string>, entry: Entry) {
  const texts = tokenize(entry.text)
  const prons = tokenize(entry.pron ?? entry.text)
  texts.forEach((t, i) => map.set(t.toLowerCase(), (prons[i] ?? t).toLowerCase()))
}

export function addEntry(lex: Lexicon, entry: Entry) {
  const { text, pron = text } = entry
  if (text.startsWith('-')) lex.suffixes.set(text.slice(1), pron.slice(1))
  else if (text.endsWith('-')) lex.prefixes.set(text.slice(0, -1), pron.slice(0, -1))
  else addPairs(lex.tokens, entry)
}

export function addLessonEntries(
  lex: Lexicon,
  lesson: { words: Pick<Word, 'text' | 'pron'>[]; forms?: Form[] },
) {
  for (const w of lesson.words) addEntry(lex, w)
  for (const f of lesson.forms ?? []) addEntry(lex, f)
}

/** 回傳一個詞的標音；詞庫沒有就回傳 undefined。 */
export function resolveToken(lex: Lexicon, token: string): string | undefined {
  const low = token.toLowerCase()
  if (/^\p{N}+$/u.test(low)) return low
  const direct = lex.tokens.get(low)
  if (direct !== undefined) return direct
  if (isCapitalized(token)) {
    const name = lex.names.get(low)
    if (name !== undefined) return name
  }
  if (low.includes('-')) {
    const parts = low.split('-').map((p) => resolveToken(lex, p))
    return parts.every((p) => p !== undefined) ? parts.join('-') : undefined
  }
  for (const [suffix, pron] of lex.suffixes) {
    if (low.length > suffix.length && low.endsWith(suffix)) {
      const base = resolveToken(lex, token.slice(0, -suffix.length))
      if (base !== undefined) return base + pron
    }
  }
  for (const [prefix, pron] of lex.prefixes) {
    if (low.length > prefix.length && low.startsWith(prefix)) {
      const base = resolveToken(lex, low.slice(prefix.length))
      if (base !== undefined) return pron + base
    }
  }
  return undefined
}

/** 整句標音；句中沒有 e 就回傳 undefined（毋須另外顯示）。 */
export function pronOf(lex: Lexicon, sentence: string): string | undefined {
  if (!hasE(sentence)) return undefined
  return mapTokens(sentence, (t) => {
    const pron = resolveToken(lex, t)
    if (pron === undefined) return t
    return isCapitalized(t) ? capitalize(pron) : pron
  })
}
