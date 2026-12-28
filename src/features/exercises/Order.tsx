import { useMemo, useState } from 'react'
import { gradeExact } from '../../lib/grade.ts'
import { scramble } from '../../lib/shuffle.ts'
import type { OrderExercise } from '../../lib/types.ts'
import type { ViewProps } from './types.ts'

export function Order({ exercise, result, onAnswer }: ViewProps<OrderExercise>) {
  const tokens = useMemo(() => scramble(exercise.tokens), [exercise])
  const [picked, setPicked] = useState<number[]>([])
  const locked = Boolean(result)
  const sentence = picked.map((i) => tokens[i]).join(' ')

  return (
    <>
      <p className="prompt">{exercise.yue}</p>
      <div className="tray" aria-label="你的句子" aria-live="polite">
        {picked.length === 0 && <span className="tray-hint">按下面的詞，排成一句</span>}
        {picked.map((i) => (
          <button
            key={i}
            type="button"
            className="chip"
            lang="id"
            disabled={locked}
            onClick={() => setPicked(picked.filter((p) => p !== i))}
          >
            {tokens[i]}
          </button>
        ))}
      </div>
      <div className="chips">
        {tokens.map((t, i) => (
          <button
            key={i}
            type="button"
            className="chip"
            lang="id"
            disabled={locked || picked.includes(i)}
            onClick={() => setPicked([...picked, i])}
          >
            {t}
          </button>
        ))}
      </div>
      {!locked && (
        <button
          type="button"
          className="button button-wide push-down"
          disabled={picked.length !== tokens.length}
          onClick={() => onAnswer(gradeExact(sentence, [exercise.answer, ...(exercise.accept ?? [])]))}
        >
          檢查
        </button>
      )}
    </>
  )
}
