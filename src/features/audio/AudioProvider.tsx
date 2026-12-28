import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { pickVoice } from '../../lib/voice.ts'
import { FileSource, FirstAvailable, TtsSource, type AudioRequest } from './source.ts'

export type VoiceStatus = 'loading' | 'ready' | 'missing'

type AudioApi = {
  status: VoiceStatus
  /** 正在播放的文字；慢速時加上「:slow」。 */
  playing: string | undefined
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
  const tts = useMemo(() => new TtsSource(() => voice.current), [])
  const source = useMemo(() => new FirstAvailable(new FileSource(), tts), [tts])

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setStatus('missing')
      return
    }
    const refresh = () => {
      voice.current = pickVoice(speechSynthesis.getVoices())
      if (voice.current) setStatus('ready')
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
      // 沒有印尼語語音就不出聲，畫面另有安裝說明。
      if (!source.canPlay(request)) return
      const key = playKey(request)
      setPlaying(key)
      try {
        await source.play(request)
      } catch (e) {
        console.warn('播放失敗', e)
      } finally {
        setPlaying((now) => (now === key ? undefined : now))
      }
    },
    [source],
  )
  const stop = useCallback(() => source.stop(), [source])
  const canPlay = useCallback((r: AudioRequest) => source.canPlay(r), [source, status])

  const api = useMemo(
    () => ({ status, playing, canPlay, play, stop }),
    [status, playing, canPlay, play, stop],
  )
  return <Context.Provider value={api}>{children}</Context.Provider>
}
