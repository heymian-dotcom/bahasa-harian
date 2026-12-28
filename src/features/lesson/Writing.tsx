import { useEffect, useRef, useState } from 'react'
import { db } from '../../data/db.ts'
import { setMeta } from '../../data/store.ts'
import { tokenize } from '../../lib/text.ts'
import type { JournalistTask } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'

const SAVE_DELAY = 400

/** 按筆記自己寫，再對照範文和檢查清單。不評分；草稿存在本機，也會包括在備份內。 */
export function Writing({ task, lessonId }: { task: JournalistTask; lessonId: string }) {
  const key = `draft:${lessonId}`
  const [draft, setDraft] = useState('')
  const [compare, setCompare] = useState(false)
  const pending = useRef<{ timer: number; text: string } | undefined>(undefined)

  useEffect(() => {
    void db.meta.get(key).then((row) => {
      if (typeof row?.value === 'string') setDraft(row.value)
    })
    // 離開時把未存的字立即寫入。
    return () => {
      if (!pending.current) return
      clearTimeout(pending.current.timer)
      void setMeta(key, pending.current.text)
    }
  }, [key])

  const change = (text: string) => {
    setDraft(text)
    if (pending.current) clearTimeout(pending.current.timer)
    const timer = window.setTimeout(() => {
      pending.current = undefined
      void setMeta(key, text)
    }, SAVE_DELAY)
    pending.current = { timer, text }
  }

  return (
    <div className="writing">
      <h3>採訪筆記</h3>
      <ul className="fact-list">
        {task.notes?.map((n) => <li key={n}>{n}</li>)}
      </ul>
      <label htmlFor="draft">你的稿</label>
      <textarea
        id="draft"
        lang="id"
        rows={9}
        value={draft}
        onChange={(e) => change(e.target.value)}
        placeholder="用印尼語寫，寫多少都可以"
        autoCapitalize="sentences"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />
      <p className="hint">{tokenize(draft).length} 個詞・草稿會自動儲存，可以分幾次寫</p>
      <button type="button" className="button button-quiet" aria-expanded={compare} onClick={() => setCompare(!compare)}>
        {compare ? '收起範文' : '寫好了，對照範文'}
      </button>
      {compare && (
        <>
          <h3>自我檢查</h3>
          <ul className="checklist">
            {task.checklist?.map((c) => (
              <li key={c}>
                <label><input type="checkbox" /> <span>{c}</span></label>
              </li>
            ))}
          </ul>
          <h3>範文</h3>
          <p className="hint">範文只是其中一種寫法，和你的不同不代表你寫錯。</p>
          <ol className="news">
            {task.model?.map((s) => (
              <li key={s.id}>
                <Indo text={s.id} />
                <SpeakButtons text={s.id} audioFile={s.audioFile} />
                <p className="translation">{s.yue}</p>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  )
}
