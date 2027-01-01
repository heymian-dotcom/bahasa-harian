import type { GradeResult } from '../../lib/grade.ts'
import type { Exercise } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { DictationAudio } from './DictationAudio.tsx'
import { WordMarks } from './WordMarks.tsx'

const TITLE = { correct: '正確', almost: '差少少', wrong: '不對' } as const

const REASON = {
  contrast: '錯的正是這課要分清的音，所以算錯。',
  otherWord: '你打的是另一個印尼語詞。',
} as const

/** 完整句子的正式拼寫，用來顯示和播放。 */
export function fullSentence(x: Exercise): string {
  switch (x.type) {
    case 'minimalPair':
      return x.answer
    case 'dictation':
    case 'speak':
      return x.text
    case 'fill':
      return x.listen ?? x.sentence.replace('___', x.answer)
    default:
      return x.answer
  }
}

function Marked({ text, at, tone }: { text: string; at?: number; tone: 'bad' | 'good' }) {
  if (at === undefined) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark className={`mark-${tone}`}>{text[at] === ' ' ? '␣' : (text[at] ?? '')}</mark>
      {text.slice(at + 1)}
    </>
  )
}

type Props = {
  exercise: Exercise
  result: GradeResult
  /** 選擇題的對錯已在選項上標出，不用再對照。 */
  chosen?: boolean
}

export function Feedback({ exercise, result, chosen = false }: Props) {
  const { verdict, edit, reason, given, expected } = result
  const sentence = fullSentence(exercise)
  const dictation = exercise.type === 'dictation'
  const typed = !chosen && verdict !== 'correct' && exercise.type !== 'minimalPair' && !('options' in exercise && exercise.options)
  return (
    <div className={`feedback feedback-${verdict}`} role="status">
      <p className="feedback-title">{TITLE[verdict]}</p>
      {reason && <p>{REASON[reason]}</p>}
      {typed && dictation && <WordMarks expected={expected} given={given} />}
      {typed && !dictation && (
        <dl className="diff" lang="id">
          <dt lang="zh-Hant-HK">你的答案</dt>
          <dd><Marked text={given} at={edit?.kind === 'missing' ? undefined : edit?.givenIndex} tone="bad" /></dd>
          <dt lang="zh-Hant-HK">正確答案</dt>
          <dd><Marked text={expected} at={edit?.kind === 'extra' ? undefined : edit?.expectedIndex} tone="good" /></dd>
        </dl>
      )}
      {exercise.type !== 'minimalPair' && (
        <div className="feedback-sentence">
          <Indo text={sentence} />
          {dictation ? (
            <DictationAudio exercise={exercise} revealed />
          ) : (
            <SpeakButtons text={sentence} audioFile={'audioFile' in exercise ? exercise.audioFile : undefined} />
          )}
          <p className="translation">{exercise.yue}</p>
        </div>
      )}
    </div>
  )
}
