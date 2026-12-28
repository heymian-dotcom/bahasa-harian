import { knownWords } from '../../data/content.ts'
import { gradeTyped } from '../../lib/grade.ts'
import type { TranslateExercise } from '../../lib/types.ts'
import { TypedAnswer } from './TypedAnswer.tsx'
import type { ViewProps } from './types.ts'

export function Translate({ exercise, contrasts, result, onAnswer }: ViewProps<TranslateExercise>) {
  const { yue, answer, accept = [], hint } = exercise
  return (
    <>
      <p className="prompt prompt-large">{yue}</p>
      {hint && !result && <p className="hint">{hint}</p>}
      <TypedAnswer
        label="用印尼語打出來"
        locked={Boolean(result)}
        onSubmit={(v) => onAnswer(gradeTyped(v, [answer, ...accept], contrasts, knownWords))}
      />
    </>
  )
}
