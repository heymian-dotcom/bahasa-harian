import { useEffect, useRef, useState } from 'react'
import { knownWords } from '../../data/content.ts'
import { clozeOf } from '../../lib/dictation.ts'
import { gradeTyped, type GradeResult } from '../../lib/grade.ts'
import { normalize } from '../../lib/text.ts'
import type { DictationExercise, Lesson } from '../../lib/types.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { DictationAudio } from './DictationAudio.tsx'
import { Feedback } from './Feedback.tsx'
import { TypedAnswer } from './TypedAnswer.tsx'

type Props = {
  exercise: DictationExercise
  lesson: Lesson
  /** 有選項就是「揀意思」，沒有就是「填漏字」。 */
  meanings?: string[]
  onAnswered: (result: GradeResult) => void
  onNext: () => void
}

/** 比整句聽寫容易的兩種做法，用同一段聲音。 */
export function ListenQuiz({ exercise, lesson, meanings, onAnswered, onNext }: Props) {
  const { failed } = useAudio()
  const [result, setResult] = useState<GradeResult>()
  const next = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (result) next.current?.focus({ preventScroll: true })
  }, [result])
  const answer = (r: GradeResult) => {
    setResult(r)
    onAnswered(r)
  }

  return (
    <div className="exercise">
      {!result && (
        <div className="listen-stage">
          <DictationAudio exercise={exercise} />
          <p className="hint" role="status">
            {failed !== undefined ? '未能播放，請再按一次，並檢查媒體音量。'
              : meanings ? '聽完揀出意思。' : '聽完填上漏了的詞。'}
          </p>
        </div>
      )}
      {meanings
        ? <Meanings options={meanings} answer={exercise.yue} result={result} onAnswer={answer} />
        : <Gap exercise={exercise} lesson={lesson} result={result} onAnswer={answer} />}
      {result && <Feedback exercise={exercise} result={result} chosen={Boolean(meanings)} />}
      {result && (
        <button ref={next} type="button" className="button button-wide push-down" onClick={onNext}>繼續</button>
      )}
    </div>
  )
}

type Part = { result: GradeResult | undefined; onAnswer: (r: GradeResult) => void }

function Meanings({ options, answer, result, onAnswer }: Part & { options: string[]; answer: string }) {
  return (
    <div className="choices">
      {options.map((o) => {
        const mark = !result ? '' : o === answer ? ' is-right' : result.given === o ? ' is-wrong' : ''
        return (
          <button
            key={o}
            type="button"
            className={`choice${mark}`}
            disabled={Boolean(result)}
            onClick={() => onAnswer({ verdict: o === answer ? 'correct' : 'wrong', expected: answer, given: o })}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

function Gap({ exercise, lesson, result, onAnswer }: Part & { exercise: DictationExercise; lesson: Lesson }) {
  const fresh = new Set(lesson.words.map((w) => normalize(w.text)))
  const { before, answer, after } = clozeOf(exercise.id, exercise.text, fresh)
  if (result) return null
  return (
    <>
      <p className="fill-sentence" lang="id">
        {before}<span className="blank">&nbsp;</span>{after}
      </p>
      <TypedAnswer
        label="漏了哪個詞？"
        autoFocus={false}
        locked={false}
        onSubmit={(v) => onAnswer(gradeTyped(v, [answer], lesson.contrasts, knownWords))}
      />
    </>
  )
}
