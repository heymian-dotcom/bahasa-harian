import { useState } from 'react'
import type { JournalistTask, Lesson, Sentence } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { Prose } from '../../ui/Prose.tsx'
import { PassageTools } from '../audio/PassageTools.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { usePlayAll } from '../audio/usePlayAll.ts'
import { Interview } from './Interview.tsx'
import { Writing } from './Writing.tsx'

const TITLE: Record<JournalistTask['kind'], string> = {
  ask: '採訪',
  read: '讀新聞',
  interview: '模擬採訪',
  write: '寫稿',
}

/** 記者任務的開場；之後的題目沿用一般題型。 */
export function TaskStep({ task, lesson }: { task: JournalistTask; lesson: Lesson }) {
  return (
    <article className="task">
      <p className="instruction">記者任務</p>
      <h2>{TITLE[task.kind]}</h2>
      <Prose text={task.brief} />
      {task.lines && <News lines={task.lines} />}
      {task.turns && <Interview turns={task.turns} />}
      {task.kind === 'write' && <Writing task={task} lessonId={lesson.id} />}
    </article>
  )
}

/** 可以逐句看翻譯，也可以一次過全部打開。 */
function News({ lines }: { lines: Sentence[] }) {
  const [showAll, setShowAll] = useState(false)
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  const { current, available, toggle } = usePlayAll(lines)
  return (
    <>
      <PassageTools
        available={available}
        playing={current !== undefined}
        onToggle={toggle}
        showYue={showAll}
        onShowYue={(show) => {
          setShowAll(show)
          setOpen(new Set())
        }}
      />
      <ol className="news">
        {lines.map((line, i) => (
          <li key={i} className={current === i ? 'is-current' : undefined}>
            <Indo text={line.id} />
            <SpeakButtons text={line.id} audioFile={line.audioFile} />
            {showAll || open.has(i) ? (
              <p className="translation">{line.yue}</p>
            ) : (
              <button type="button" className="text-button" onClick={() => setOpen(new Set(open).add(i))}>
                看翻譯
              </button>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}
