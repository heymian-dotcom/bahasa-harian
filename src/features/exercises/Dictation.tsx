import { knownWords } from '../../data/content.ts'
import { gradeTyped } from '../../lib/grade.ts'
import type { DictationExercise } from '../../lib/types.ts'
import { TypedAnswer } from './TypedAnswer.tsx'
import type { ViewProps } from './types.ts'

export function Dictation({ exercise, contrasts, result, onAnswer }: ViewProps<DictationExercise>) {
  const { text, accept = [] } = exercise

  return (
    <TypedAnswer
      label="打出你聽到的句子"
      autoFocus={false}
      locked={Boolean(result)}
      onSubmit={(v) => onAnswer(gradeTyped(v, [text, ...accept], contrasts, knownWords))}
    />
  )
}
