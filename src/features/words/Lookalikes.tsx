import { differentLetters } from '../../lib/drill.ts'
import type { Word } from '../../lib/types.ts'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { similarTo } from './deck.ts'

const LIMIT = 4

/** 標出 text 和 other 不同的字母。 */
export function MarkedWord({ text, other }: { text: string; other: string }) {
  const marks = differentLetters(text, other)
  return <span lang="id">{[...text].map((c, i) => (marks.has(i) ? <mark key={i}>{c}</mark> : c))}</span>
}

/** 串法相似的詞並排，畫線的字母就是分別。first 是剛才揀錯的詞，排最前。 */
export function Lookalikes({ word, first }: { word: Word; first?: string }) {
  const found = [...similarTo(word)].sort((a, b) => Number(b.id === first) - Number(a.id === first)).slice(0, LIMIT)
  if (!found.length) return null
  return (
    <section className="lookalikes">
      <h2>不要和這些詞搞亂</h2>
      <ul>
        {found.map((w) => (
          <li key={w.id}>
            <MarkedWord text={w.text} other={word.text} />
            <span>{w.yue}</span>
            <SpeakButtons text={w.text} audioFile={w.audioFile} />
          </li>
        ))}
      </ul>
    </section>
  )
}
