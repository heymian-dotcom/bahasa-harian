import { useEffect, useMemo, useState } from 'react'
import { db } from '../../data/db.ts'
import { completeLesson, recordAnswer, saveStep } from '../../data/store.ts'
import { lessonSteps, type Step } from '../../lib/steps.ts'
import type { Lesson } from '../../lib/types.ts'
import { Player } from '../../ui/Player.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { VoiceNotice } from '../audio/VoiceNotice.tsx'
import { ExerciseCard, type Outcome } from '../exercises/ExerciseCard.tsx'
import { DialogueStep } from './DialogueStep.tsx'
import { GrammarStep } from './GrammarStep.tsx'
import { LessonDone, type Score } from './LessonDone.tsx'
import { TaskStep } from './TaskStep.tsx'
import { WordStep } from './WordStep.tsx'

type Props = { lesson: Lesson; onExit: () => void; onDone?: () => void }

export function LessonPlayer({ lesson, onExit, onDone }: Props) {
  const steps = useMemo(() => lessonSteps(lesson), [lesson])
  const [index, setIndex] = useState<number>()
  const [score, setScore] = useState<Score>({ right: 0, wrong: 0, skipped: 0 })
  const { stop } = useAudio()

  // 上次未做完的話，由離開那一步繼續。
  useEffect(() => {
    void db.lessons.get(lesson.id).then((row) => setIndex(Math.min(row?.step ?? 0, steps.length - 1)))
  }, [lesson, steps])

  // 換步就停聲和返回頁頂。
  useEffect(() => {
    scrollTo(0, 0)
    return stop
  }, [index, stop])

  if (index === undefined) return null
  if (index >= steps.length) {
    return <LessonDone lesson={lesson} score={score} onNext={onDone ?? onExit} />
  }

  const step = steps[index] as Step
  const advance = async () => {
    const next = index + 1
    if (next >= steps.length) await completeLesson(lesson)
    else await saveStep(lesson.id, next)
    setIndex(next)
  }
  const afterExercise = (outcome: Outcome) => {
    const key = outcome === 'skipped' ? 'skipped' : outcome === 'wrong' ? 'wrong' : 'right'
    if (step.kind === 'exercise' && step.exercise.type !== 'speak') {
      setScore((s) => ({ ...s, [key]: s[key] + 1 }))
    }
    void advance()
  }

  return (
    <Player
      progress={index / steps.length}
      onClose={onExit}
      onBack={index > 0 && step.kind !== 'exercise' ? () => setIndex(index - 1) : undefined}
    >
      {index === 0 && <VoiceNotice compact />}
      {step.kind === 'exercise' ? (
        <ExerciseCard
          key={step.exercise.id}
          exercise={step.exercise}
          lesson={lesson}
          onAnswered={(verdict) => void recordAnswer(step.exercise, lesson, verdict)}
          onNext={afterExercise}
        />
      ) : (
        <>
          <StepView step={step} lesson={lesson} />
          <button type="button" className="button button-wide push-down" onClick={() => void advance()}>
            {step.kind === 'dialogue' ? '開始練習' : '繼續'}
          </button>
        </>
      )}
    </Player>
  )
}

function StepView({ step, lesson }: { step: Exclude<Step, { kind: 'exercise' }>; lesson: Lesson }) {
  switch (step.kind) {
    case 'word':
      return <WordStep key={step.word.id} word={step.word} index={step.index} total={lesson.words.length} />
    case 'grammar':
      return <GrammarStep lesson={lesson} />
    case 'dialogue':
      return <DialogueStep lesson={lesson} />
    case 'task':
      return lesson.journalistTask ? <TaskStep task={lesson.journalistTask} lesson={lesson} /> : null
  }
}
