import { useEffect } from 'react'
import { knownWords } from '../../data/content.ts'
import { gradeTyped } from '../../lib/grade.ts'
import type { DictationExercise } from '../../lib/types.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { TypedAnswer } from './TypedAnswer.tsx'
import type { ViewProps } from './types.ts'

export function Dictation({ exercise, contrasts, result, onAnswer }: ViewProps<DictationExercise>) {
  const { play } = useAudio()
  const { text, audioFile, accept = [] } = exercise
  useEffect(() => void play({ text, audioFile }), [text, audioFile, play])

  return (
    <>
      <div className="listen-stage">
        <SpeakButtons text={text} audioFile={audioFile} size="large" />
      </div>
      <TypedAnswer
        label="打出你聽到的句子"
        locked={Boolean(result)}
        onSubmit={(v) => onAnswer(gradeTyped(v, [text, ...accept], contrasts, knownWords))}
      />
    </>
  )
}
