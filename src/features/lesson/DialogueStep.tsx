import { useState } from 'react'
import type { Lesson } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { PassageTools } from '../audio/PassageTools.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { usePlayAll } from '../audio/usePlayAll.ts'

/** 先聽先讀，再自己打開翻譯。 */
export function DialogueStep({ lesson }: { lesson: Lesson }) {
  const [showYue, setShowYue] = useState(false)
  const lines = lesson.dialogue
  const { current, available, toggle } = usePlayAll(lines)
  return (
    <article className="dialogue">
      <h2>對話</h2>
      <PassageTools
        available={available}
        playing={current !== undefined}
        onToggle={toggle}
        showYue={showYue}
        onShowYue={setShowYue}
      />
      <ol className="lines">
        {lines.map((line, i) => (
          <li key={i} className={current === i ? 'is-current' : undefined}>
            <span className="speaker" lang="id">{line.speaker}</span>
            <Indo text={line.id} />
            <SpeakButtons text={line.id} audioFile={line.audioFile} />
            {showYue && <p className="translation">{line.yue}</p>}
          </li>
        ))}
      </ol>
    </article>
  )
}
