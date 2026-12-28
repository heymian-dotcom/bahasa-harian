import { useState } from 'react'
import type { JournalistTask } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { Prose } from '../../ui/Prose.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'

/** 記者任務的開場；之後的題目沿用一般題型。 */
export function TaskStep({ task }: { task: JournalistTask }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  const lines = task.lines ?? []
  return (
    <article className="task">
      <p className="instruction">記者任務</p>
      <h2>{task.kind === 'ask' ? '採訪' : '讀新聞'}</h2>
      <Prose text={task.brief} />
      {lines.length > 0 && (
        <ol className="news">
          {lines.map((line, i) => (
            <li key={i}>
              <Indo text={line.id} />
              <SpeakButtons text={line.id} audioFile={line.audioFile} />
              {open.has(i) ? (
                <p className="translation">{line.yue}</p>
              ) : (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setOpen(new Set(open).add(i))}
                >
                  看翻譯
                </button>
              )}
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}
