import { clipOf } from '../../data/content.ts'
import type { Pace } from '../../lib/pace.ts'
import type { DictationExercise } from '../../lib/types.ts'
import { Icon } from '../../ui/Icon.tsx'
import { playKey, useAudio } from '../audio/AudioProvider.tsx'
import type { AudioRequest } from '../audio/source.ts'
import { choosePace, usePace } from '../audio/usePace.ts'

const CHOICES = [['slow', '慢'], ['medium', '中'], ['original', '原速']] as const

export const dictationRequest = ({ id, text, audioFile }: DictationExercise, pace: Pace): AudioRequest => ({
  text, audioFile, pace, measured: clipOf(id)?.pace,
})

type Props = {
  exercise: DictationExercise
  /** 答完之後，每段直接寫出內容。 */
  revealed?: boolean
}

/** 聽寫的播放掣：整句、更慢、逐段，以及三檔語速。 */
export function DictationAudio({ exercise, revealed = false }: Props) {
  const { play, playing, canPlay } = useAudio()
  const pace = usePace()
  const clip = clipOf(exercise.id)
  const whole = dictationRequest(exercise, pace)
  if (!canPlay(whole)) return null

  const button = (request: AudioRequest, label: string, aria: string, extra = '', icon = false) => (
    <button
      key={playKey(request)}
      type="button"
      className={`speak ${extra}${playing === playKey(request) ? ' is-playing' : ''}`}
      onClick={() => void play(request)}
      aria-label={aria}
    >
      {icon && <Icon name="sound" />}
      <span lang={revealed && extra.includes('part') ? 'id' : undefined}>{label}</span>
    </button>
  )
  const apart = clip && clip.parts.length > 1 ? { ...whole, audioFile: clip.slowFile } : undefined

  return (
    <div className={`dictation-audio${revealed ? ' is-revealed' : ''}`}>
      <div className="speak-group">
        {button(whole, '播放', '播放題目', 'speak-main', true)}
        {button(dictationRequest(exercise, 'extraSlow'), '更慢', '更慢播放題目')}
        {apart && button(apart, '逐段', '逐段播放，每段之間有停頓')}
      </div>
      {apart && (
        <div className="speak-group parts" role="group" aria-label="只聽其中一段">
          {clip?.parts.map(([start, end, text], i) =>
            button(
              { ...apart, text, part: { start, end } },
              revealed ? text : String(i + 1),
              revealed ? `播放：${text}` : `只聽第 ${i + 1} 段，共 ${clip.parts.length} 段`,
              'speak-part',
            ),
          )}
        </div>
      )}
      <div className="segmented" role="group" aria-label="播放語速">
        {CHOICES.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={pace === value}
            onClick={() => {
              choosePace(value)
              void play(dictationRequest(exercise, value))
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
