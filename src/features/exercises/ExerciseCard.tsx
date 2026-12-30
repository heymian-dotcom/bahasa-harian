import { useEffect, useRef, useState } from 'react'
import type { GradeResult, Verdict } from '../../lib/grade.ts'
import type { Exercise, Lesson } from '../../lib/types.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { BackupPlayer } from '../audio/BackupPlayer.tsx'
import type { AudioRequest } from '../audio/source.ts'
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

function listeningPrompt(x: Exercise): AudioRequest | undefined {
  if (x.type === 'dictation') return x
  if (x.type === 'minimalPair') return x.options.find((o) => o.text === x.answer)
  if (x.type === 'fill' && x.listen) return { text: x.listen }
}

type Props = {
  exercise: Exercise
  lesson: Lesson
  onNext: (outcome: Outcome) => void
} & (
  | { practice: true; onAnswered?: never }
  | { practice?: false; onAnswered: (verdict: Verdict) => void }
)

export function ExerciseCard({ exercise, lesson, practice, onAnswered, onNext }: Props) {
  const { status, canPlay, play, failed } = useAudio()
  const [result, setResult] = useState<GradeResult>()
  const next = useRef<HTMLButtonElement>(null)
  const prompt = listeningPrompt(exercise)
  const dictation = exercise.type === 'dictation'
  const { text, audioFile } = prompt ?? {}
  const available = prompt && canPlay(prompt)
  const blocked = prompt && !available && status === 'missing'
  const retry = prompt && failed === text
  let hint = dictation ? '按「播放」聽合成語音，再打出句子。' : ''
  if (!available) hint = '正在載入語音……'
  else if (retry) hint = '未能播放，請按喇叭再試，並檢查媒體音量。'

  // 等到這一題有聲音才播。音檔已可用時，語音清單稍後載入也不用重播。
  useEffect(() => {
    if (!practice && available && text) void play({ text, audioFile, dictation })
  }, [practice, available, text, audioFile, dictation, play])

  const answer = (r: GradeResult) => {
    setResult(r)
    onAnswered?.(r.verdict)
  }
  // 答完後把焦點移到「繼續」：收起鍵盤，按 Enter 就去下一題。
  useEffect(() => {
    if (result) next.current?.focus({ preventScroll: true })
  }, [result])

  const props = { contrasts: lesson.contrasts, result, onAnswer: answer }
  return (
    <div className="exercise">
      {!practice && <h2 className="instruction">{INSTRUCTION[exercise.type]}</h2>}
      {prompt && !blocked && (
        <div className="listen-stage">
          {available && <SpeakButtons text={prompt.text} audioFile={audioFile} dictation={dictation} size="large" hideText />}
          {hint && <p className="hint" role="status">{hint}</p>}
          {audioFile && <BackupPlayer src={audioFile} dictation={dictation} />}
        </div>
      )}
      {blocked ? <VoiceNotice compact /> : <View exercise={exercise} {...props} />}
      {result && <Feedback exercise={exercise} result={result} />}
      {(result || blocked || retry || exercise.type === 'speak') && (
        <button
          ref={next}
          type="button"
          className="button button-wide push-down"
          onClick={() => onNext(result?.verdict ?? 'skipped')}
        >
          {!result && (blocked || retry) ? '略過這題' : '繼續'}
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
