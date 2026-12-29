import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { pickVoice } from '../../lib/voice.ts'
import { FileSource, FirstAvailable, TtsSource, type AudioRequest } from './source.ts'

export type VoiceStatus = 'loading' | 'ready' | 'missing'

type AudioApi = {
  status: VoiceStatus
  /** 正在播放的文字；慢速時加上「:slow」。 */
  playing: string | undefined
  failed: string | undefined
  canPlay: (request: AudioRequest) => boolean
  play: (request: AudioRequest) => Promise<void>
  stop: () => void
}

const Context = createContext<AudioApi | undefined>(undefined)

export const useAudio = (): AudioApi => {
  const api = useContext(Context)
  if (!api) throw new Error('useAudio 要放在 AudioProvider 內')
  return api
}

export const playKey = ({ text, slow }: AudioRequest) => (slow ? `${text}:slow` : text)

/** Chrome 和 Android 要等一會才交出 voice 清單。 */
const GIVE_UP_AFTER = 3000

export function AudioProvider({ children }: { children: ReactNode }) {
  const voice = useRef<SpeechSynthesisVoice | undefined>(undefined)
  const [status, setStatus] = useState<VoiceStatus>('loading')
  const [playing, setPlaying] = useState<string>()
  const [failed, setFailed] = useState<string>()
  const run = useRef(0)
  const tts = useMemo(() => new TtsSource(() => voice.current), [])
  const source = useMemo(() => new FirstAvailable(new FileSource(), tts), [tts])

  useEffect(() => {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setStatus('missing')
      return
    }
    const refresh = () => {
      try {
        voice.current = pickVoice(speechSynthesis.getVoices())
      } catch {
        // 部分內置瀏覽器只提供了介面，讀取清單會出錯。音檔仍可照播。
        voice.current = undefined
      }
      if (voice.current) setStatus('ready')
      else setStatus((prev) => prev === 'ready' ? 'missing' : prev)
      return voice.current !== undefined
    }
    const poll = setInterval(() => refresh() && clearInterval(poll), 250)
    const giveUp = setTimeout(() => {
      clearInterval(poll)
      if (!refresh()) setStatus('missing')
    }, GIVE_UP_AFTER)
    // 由系統設定裝完語音返回時，再看一次。
    const onVisible = () => document.visibilityState === 'visible' && refresh()
    speechSynthesis.addEventListener?.('voiceschanged', refresh)
    document.addEventListener('visibilitychange', onVisible)
    refresh()
    return () => {
      clearInterval(poll)
      clearTimeout(giveUp)
      speechSynthesis.removeEventListener?.('voiceschanged', refresh)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  useEffect(() => {
    if (status !== 'ready') return
    const unlock = () => tts.unlock()
    document.addEventListener('click', unlock, { once: true, capture: true })
    return () => document.removeEventListener('click', unlock, { capture: true })
  }, [status, tts])

  const play = useCallback(
    async (request: AudioRequest) => {
      // 沒有音檔也沒有印尼語語音，畫面另有安裝說明。
      if (!source.canPlay(request)) return
      const id = ++run.current
      setFailed(undefined)
      setPlaying(playKey(request))
      try {
        await source.play(request)
      } catch (e) {
        if (id === run.current) {
          setFailed(request.text)
          console.warn('播放失敗', e)
        }
      } finally {
        if (id === run.current) setPlaying(undefined)
      }
    },
    [source],
  )
  const stop = useCallback(() => {
    run.current++
    source.stop()
    setPlaying(undefined)
    setFailed(undefined)
  }, [source])
  const canPlay = useCallback((r: AudioRequest) => source.canPlay(r), [source, status])

  const api = useMemo(
    () => ({ status, playing, failed, canPlay, play, stop }),
    [status, playing, failed, canPlay, play, stop],
  )
  return <Context.Provider value={api}>{children}</Context.Provider>
}
