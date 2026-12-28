import { useEffect, useRef, useState } from 'react'
import type { GradeResult, Verdict } from '../../lib/grade.ts'
import type { Exercise, Lesson } from '../../lib/types.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { VoiceNotice } from '../audio/VoiceNotice.tsx'
import { Dictation } from './Dictation.tsx'
import { Feedback } from './Feedback.tsx'
import { Fill } from './Fill.tsx'
import { MinimalPair } from './MinimalPair.tsx'
import { Order } from './Order.tsx'
import { Speak } from './Speak.tsx'
import { Translate } from './Translate.tsx'

export type Outcome = Verdict | 'skipped'

const INSTRUCTION: Record<Exercise['type'], string> = {
  minimalPair: '你聽到哪一個？',
  dictation: '聽寫',
  order: '排成正確的句子',
  fill: '填空',
  translate: '譯成印尼語',
  speak: '跟讀',
}

const needsAudio = (x: Exercise) =>
  x.type === 'minimalPair' || x.type === 'dictation' || (x.type === 'fill' && Boolean(x.listen))

type Props = {
  exercise: Exercise
  lesson: Lesson
  onAnswered: (verdict: Verdict) => void
  onNext: (outcome: Outcome) => void
}

export function ExerciseCard({ exercise, lesson, onAnswered, onNext }: Props) {
  const { status } = useAudio()
  const [result, setResult] = useState<GradeResult>()
  const next = useRef<HTMLButtonElement>(null)
  const blocked = needsAudio(exercise) && status === 'missing'

  const answer = (r: GradeResult) => {
    setResult(r)
    onAnswered(r.verdict)
  }
  // 答完後把焦點移到「繼續」：收起鍵盤，按 Enter 就去下一題。
  useEffect(() => {
    if (result) next.current?.focus({ preventScroll: true })
  }, [result])

  const props = { contrasts: lesson.contrasts, result, onAnswer: answer }
  return (
    <div className="exercise">
      <h2 className="instruction">{INSTRUCTION[exercise.type]}</h2>
      {blocked ? <VoiceNotice compact /> : <View exercise={exercise} {...props} />}
      {result && <Feedback exercise={exercise} result={result} />}
      {(result || blocked || exercise.type === 'speak') && (
        <button
          ref={next}
          type="button"
          className="button button-wide push-down"
          onClick={() => onNext(result?.verdict ?? 'skipped')}
        >
          {blocked ? '略過這題' : '繼續'}
        </button>
      )}
    </div>
  )
}

function View({ exercise: x, ...props }: { exercise: Exercise } & Omit<Parameters<typeof Order>[0], 'exercise'>) {
  switch (x.type) {
    case 'minimalPair':
      return <MinimalPair exercise={x} {...props} />
    case 'dictation':
      return <Dictation exercise={x} {...props} />
    case 'order':
      return <Order exercise={x} {...props} />
    case 'fill':
      return <Fill exercise={x} {...props} />
    case 'translate':
      return <Translate exercise={x} {...props} />
    case 'speak':
      return <Speak exercise={x} />
  }
}
