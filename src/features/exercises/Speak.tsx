import { useEffect, useRef } from 'react'
import type { SpeakExercise } from '../../lib/types.ts'
import { Icon } from '../../ui/Icon.tsx'
import { Indo } from '../../ui/Indo.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { useRecorder } from '../audio/useRecorder.ts'

/** 錄音後自己對比，不評分。 */
export function Speak({ exercise }: { exercise: SpeakExercise }) {
  const { state, url, start, stop } = useRecorder()
  const player = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    if (url) void player.current?.play().catch(() => undefined)
  }, [url])

  return (
    <>
      <div className="speak-model">
        <Indo text={exercise.text} size="big" />
        <p className="translation">{exercise.yue}</p>
        <SpeakButtons text={exercise.text} audioFile={exercise.audioFile} size="large" />
      </div>
      {state === 'unsupported' && <p className="hint">這個瀏覽器不能錄音。聽示範，跟着大聲讀三次就可以。</p>}
      {state === 'denied' && (
        <p className="hint">未能使用咪高峰。請在系統設定容許這個 App 用咪高峰，或者直接跟着讀。</p>
      )}
      <div className="recorder">
        {state === 'recording' ? (
          <button type="button" className="button button-record is-recording" onClick={stop}>
            <Icon name="stop" /> 停止錄音
          </button>
        ) : (
          state !== 'unsupported' && (
            <button type="button" className="button button-record" onClick={() => void start()}>
              <Icon name="mic" /> {url ? '再錄一次' : '錄音'}
            </button>
          )
        )}
        {url && (
          <button
            type="button"
            className="button button-quiet"
            onClick={() => void player.current?.play()}
          >
            <Icon name="play" /> 聽自己
          </button>
        )}
        <audio ref={player} src={url} />
      </div>
      {url && <p className="hint">輪流聽示範和自己的錄音，留意這課的重點音。</p>}
    </>
  )
}
