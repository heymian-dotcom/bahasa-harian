import { useEffect, useRef, useState } from 'react'
import type { Lesson } from '../../lib/types.ts'
import { Icon } from '../../ui/Icon.tsx'
import { Indo } from '../../ui/Indo.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'

/** 先聽先讀，再自己打開翻譯。 */
export function DialogueStep({ lesson }: { lesson: Lesson }) {
  const { play, stop, canPlay } = useAudio()
  const [showYue, setShowYue] = useState(false)
  const [current, setCurrent] = useState<number>()
  const run = useRef(0)
  const lines = lesson.dialogue

  const halt = () => {
    run.current++
    stop()
    setCurrent(undefined)
  }
  useEffect(() => () => void run.current++, [])

  const playAll = async () => {
    const me = ++run.current
    for (const [i, line] of lines.entries()) {
      if (run.current !== me) return
      setCurrent(i)
      await play({ text: line.id, audioFile: line.audioFile })
    }
    if (run.current === me) setCurrent(undefined)
  }

  return (
    <article className="dialogue">
      <h2>對話</h2>
      <div className="dialogue-tools">
        {canPlay({ text: lines[0]?.id ?? '' }) && (
          <button
            type="button"
            className="button button-quiet"
            onClick={() => (current === undefined ? void playAll() : halt())}
          >
            <Icon name={current === undefined ? 'play' : 'stop'} />
            {current === undefined ? '全部播放' : '停止'}
          </button>
        )}
        <button
          type="button"
          className="button button-quiet"
          aria-pressed={showYue}
          onClick={() => setShowYue(!showYue)}
        >
          {showYue ? '收起翻譯' : '顯示翻譯'}
        </button>
      </div>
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
