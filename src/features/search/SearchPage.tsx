import { useDeferredValue, useMemo, useState } from 'react'
import { lessons } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { entriesOf, search, type SearchEntry } from '../../lib/search.ts'
import { Indo } from '../../ui/Indo.tsx'
import { WordDetail } from '../../ui/WordDetail.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { Lookalikes } from '../words/Lookalikes.tsx'
import { GrammarStep } from '../lesson/GrammarStep.tsx'

export function SearchPage() {
  const rows = useLive(() => db.lessons.toArray())
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const entries = useMemo(() => {
    const done = new Set(rows?.filter((r) => r.completedAt !== undefined).map((r) => r.id))
    return entriesOf(lessons.filter((l) => done.has(l.id)))
  }, [rows])
  const found = useMemo(() => search(entries, deferred), [entries, deferred])
  if (!rows) return null

  return (
    <div className="page search">
      <h1>查閱</h1>
      {entries.length === 0 ? (
        <p>學完第一課後，學過的詞和語法會在這裏出現。</p>
      ) : (
        <>
          <input
            type="search"
            className="search-input"
            aria-label="搜尋已學的詞和語法"
            placeholder="印尼語、中文或英文"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
          <p className="hint" role="status">
            {found.length === 0 ? '已學的內容裏找不到。試試其他寫法，或者用英文搜尋。' : `${found.length} 項`}
          </p>
          <ul className="results">
            {found.map((e) => (
              <Result key={e.key} entry={e} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function Result({ entry }: { entry: SearchEntry }) {
  const [open, setOpen] = useState(false)
  const { lesson } = entry
  return (
    <li>
      <button type="button" className="result" aria-expanded={open} onClick={() => setOpen(!open)}>
        {entry.kind === 'word' ? (
          <>
            <Indo text={entry.word.text} pron={entry.word.pron} />
            <span className="result-gloss">{entry.word.yue}</span>
          </>
        ) : (
          <>
            <span className="result-grammar">{lesson.grammar.point}</span>
            <span className="result-gloss">語法・{lesson.title}</span>
          </>
        )}
      </button>
      {open && (
        <div className="result-detail">
          {entry.kind === 'word' ? (
            <>
              <SpeakButtons text={entry.word.text} audioFile={entry.word.audioFile} />
              <Lookalikes word={entry.word} />
              <WordDetail word={entry.word} />
              <p className="hint">出自「{lesson.title}」</p>
            </>
          ) : (
            <GrammarStep lesson={lesson} />
          )}
        </div>
      )}
    </li>
  )
}
