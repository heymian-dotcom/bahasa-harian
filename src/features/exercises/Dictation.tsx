import { useState } from 'react'
import { knownWords } from '../../data/content.ts'
import { firstLetters } from '../../lib/dictation.ts'
import { gradeTyped, type GradeResult } from '../../lib/grade.ts'
import { tokenize } from '../../lib/text.ts'
import type { DictationExercise } from '../../lib/types.ts'
import { TypedAnswer } from './TypedAnswer.tsx'
import type { ViewProps } from './types.ts'
import { WordMarks } from './WordMarks.tsx'

/** 正課和複習一次過判分；自選練習第一次錯會指出哪個詞，可以聽多次再改。 */
export function Dictation({ exercise, contrasts, result, onAnswer, practice }: ViewProps<DictationExercise>) {
  const { text, accept = [] } = exercise
  const [missed, setMissed] = useState<GradeResult>()
  const [hint, setHint] = useState(false)

  const submit = (value: string) => {
    const graded = gradeTyped(value, [text, ...accept], contrasts, knownWords)
    if (practice && !missed && graded.verdict !== 'correct') setMissed(graded)
    else onAnswer(missed ? { ...graded, retried: true } : graded)
  }
  if (result) return null
  return (
    <>
      {missed && (
        <div className="retry" role="status">
          <p>再聽一次，改好標出的地方。</p>
          <WordMarks expected={missed.expected} given={missed.given} hide />
        </div>
      )}
      <TypedAnswer label="打出你聽到的句子" autoFocus={false} long locked={false} onSubmit={submit} />
      <div className="dictation-help">
        <span className="hint">共 {tokenize(text).length} 個詞</span>
        {practice && !hint && (
          <button type="button" className="text-button" onClick={() => setHint(true)}>提示</button>
        )}
        {missed && (
          <button type="button" className="text-button" onClick={() => onAnswer(missed)}>看答案</button>
        )}
      </div>
      {hint && <p className="first-letters" lang="id">{firstLetters(text)}</p>}
    </>
  )
}
