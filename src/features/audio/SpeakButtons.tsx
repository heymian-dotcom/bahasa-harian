import { Icon } from '../../ui/Icon.tsx'
import { playKey, useAudio } from './AudioProvider.tsx'
import type { AudioRequest } from './source.ts'

type Props = Omit<AudioRequest, 'slow'> & { size?: 'large' | 'small'; hideText?: boolean }

/** 正常和慢速兩個掣。沒有印尼語語音時不顯示，由 VoiceNotice 解釋。 */
export function SpeakButtons({ text, audioFile, dictation, size = 'small', hideText }: Props) {
  const { canPlay, play, playing } = useAudio()
  const normal = { text, audioFile, dictation }
  if (!canPlay(normal)) return null
  const slow = { ...normal, slow: true }
  const cls = (key: string) => `speak speak-${size}${playing === key ? ' is-playing' : ''}`
  return (
    <span className="speak-group">
      <button
        type="button"
        className={cls(playKey(normal))}
        onClick={() => void play(normal)}
        aria-label={hideText ? '播放題目' : `播放：${text}`}
      >
        <Icon name="sound" />
        {hideText && '播放'}
      </button>
      <button
        type="button"
        className={`${cls(playKey(slow))} speak-slow`}
        onClick={() => void play(slow)}
        aria-label={hideText ? '慢速播放題目' : `慢速播放：${text}`}
      >
        {hideText ? '慢速' : '慢'}
      </button>
    </span>
  )
}
