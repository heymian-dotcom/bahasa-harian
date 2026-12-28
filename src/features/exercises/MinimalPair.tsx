import { useEffect } from 'react'
import { gradeExact } from '../../lib/grade.ts'
import type { MinimalPairExercise } from '../../lib/types.ts'
import { Pron } from '../../ui/Indo.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import type { ViewProps } from './types.ts'

export function MinimalPair({ exercise, result, onAnswer }: ViewProps<MinimalPairExercise>) {
  const { play } = useAudio()
  const target = exercise.options.find((o) => o.text === exercise.answer)
  const text = exercise.answer
  const audioFile = target?.audioFile
  useEffect(() => void play({ text, audioFile }), [text, audioFile, play])

  return (
    <>
      <div className="listen-stage">
        <SpeakButtons text={text} audioFile={audioFile} size="large" />
      </div>
      <div className="choices choices-pair">
        {exercise.options.map((o) => {
          const mark = !result ? '' : o.text === exercise.answer ? ' is-right' : result.given === o.text ? ' is-wrong' : ''
          return (
            <button
              key={o.text}
              type="button"
              className={`choice${mark}`}
              disabled={Boolean(result)}
              onClick={() => onAnswer(gradeExact(o.text, [exercise.answer]))}
            >
              <span className="choice-word" lang="id">{o.text}</span>
              {o.pron && <Pron text={o.pron} />}
              <span className="choice-gloss">{o.yue}</span>
            </button>
          )
        })}
      </div>
      {result && (
        <div className="compare-pair">
          {exercise.options.map((o) => (
            <span key={o.text}>
              <SpeakButtons text={o.text} audioFile={o.audioFile} /> <span lang="id">{o.text}</span>
            </span>
          ))}
        </div>
      )}
    </>
  )
}
