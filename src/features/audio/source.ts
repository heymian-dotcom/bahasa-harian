/** 聲音來源。有 audioFile 就播檔案，否則用裝置的印尼語 TTS。 */

import { paceRate, TTS_RATE, type Pace } from '../../lib/pace.ts'

export type AudioRequest = {
  text: string
  audioFile?: string
  slow?: boolean
  /** 聽寫專用：想聽多快。有 measured（原聲每秒音節數）就按它換算，令每題快慢一致。 */
  pace?: Pace
  measured?: number
  /** 只播音檔的其中一段（秒）。 */
  part?: { start: number; end: number }
}

export interface AudioSource {
  canPlay(request: AudioRequest): boolean
  /** 播完或被停止時完成；播不到就 reject。 */
  play(request: AudioRequest): Promise<void>
  stop(): void
}

const RATES = {
  file: { normal: 1, slow: 0.7 },
  tts: { normal: 0.95, slow: 0.55 },
}

export function playbackRate(
  source: keyof typeof RATES,
  { slow, pace, measured }: Pick<AudioRequest, 'slow' | 'pace' | 'measured'>,
) {
  if (pace) return source === 'file' ? paceRate(pace, measured) : TTS_RATE[pace]
  return slow ? RATES[source].slow : RATES[source].normal
}

const START_TIMEOUT = 8000

export class FileSource implements AudioSource {
  // Safari 的播放許可跟着元素。按過喇叭後，下一題沿用同一個播放器。
  private audio?: HTMLAudioElement
  private finish?: () => void

  canPlay(request: AudioRequest) {
    return Boolean(request.audioFile)
  }

  play({ audioFile, part, ...options }: AudioRequest) {
    if (!audioFile) return Promise.reject(new Error('沒有音檔'))
    this.stop()
    return new Promise<void>((resolve, reject) => {
      const audio = (this.audio ??= new Audio())
      const rate = playbackRate('file', options)
      // 同一個音檔不用重新載入，逐段重聽時即時有聲。
      if (audio.getAttribute('src') !== audioFile || audio.error) audio.src = audioFile
      audio.defaultPlaybackRate = rate
      audio.playbackRate = rate
      const seek = () => { audio.currentTime = part?.start ?? 0 }
      if (audio.readyState > 0) seek()
      else audio.onloadedmetadata = seek
      const finish = (error?: Error) => {
        if (this.finish !== finish) return
        clearTimeout(timer)
        clearInterval(watch)
        this.finish = undefined
        audio.onended = audio.onerror = audio.onloadedmetadata = null
        audio.pause()
        if (error) reject(error)
        else resolve()
      }
      const timer = setTimeout(() => finish(new Error('音檔載入逾時')), START_TIMEOUT)
      // timeupdate 隔 250 毫秒才來一次，段與段之間雖有空白，仍然自己看準時間停。
      const watch = part && setInterval(() => {
        if (!audio.seeking && audio.currentTime >= part.end) finish()
      }, 40)
      this.finish = finish
      audio.onended = () => finish()
      audio.onerror = () => finish(new Error('音檔播放失敗'))
      audio.play().then(() => clearTimeout(timer), finish)
    })
  }

  stop() {
    this.finish?.()
  }
}

export class TtsSource implements AudioSource {
  /** iOS 會回收沒有引用的 utterance，令 onend 不觸發，所以要留住它。 */
  private current?: { utterance: SpeechSynthesisUtterance; finish: () => void }
  private readonly getVoice: () => SpeechSynthesisVoice | undefined

  constructor(getVoice: () => SpeechSynthesisVoice | undefined) {
    this.getVoice = getVoice
  }

  canPlay() {
    return this.getVoice() !== undefined
  }

  play({ text, ...options }: AudioRequest) {
    const voice = this.getVoice()
    // 沒有印尼語 voice 就不出聲，絕不讓系統改用其他語言代讀。
    if (!voice) return Promise.reject(new Error('沒有印尼語語音'))
    this.stop()
    return new Promise<void>((resolve, reject) => {
      const u = new SpeechSynthesisUtterance(text)
      u.voice = voice
      u.lang = voice.lang.replace('_', '-')
      u.rate = playbackRate('tts', options)
      const finish = (error?: string) => {
        if (this.current?.utterance !== u) return
        clearTimeout(timer)
        this.current = undefined
        if (error) reject(new Error(error))
        else resolve()
      }
      const timer = setTimeout(() => {
        finish('語音啟動逾時')
        speechSynthesis.cancel()
      }, START_TIMEOUT)
      u.onstart = () => clearTimeout(timer)
      u.onend = () => finish()
      u.onerror = (e) => finish(e.error)
      this.current = { utterance: u, finish }
      if (speechSynthesis.paused) speechSynthesis.resume()
      speechSynthesis.speak(u)
    })
  }

  stop() {
    // 沒有在讀就不要 cancel：部分瀏覽器會連緊接着的 speak 也一併取消。
    if (!this.current) return
    this.current.finish()
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel()
  }

  /** iOS 要由用戶的觸碰觸發過一次，之後才容許自動播放。 */
  unlock() {
    const voice = this.getVoice()
    if (!voice || this.current) return
    const u = new SpeechSynthesisUtterance(' ')
    u.voice = voice
    u.volume = 0
    speechSynthesis.speak(u)
  }
}

/** 音檔失效時才試印尼語 TTS。已經換題或重播就不再接手。 */
export class FirstAvailable implements AudioSource {
  private readonly sources: AudioSource[]
  private run = 0

  constructor(...sources: AudioSource[]) {
    this.sources = sources
  }

  canPlay(request: AudioRequest) {
    return this.sources.some((s) => s.canPlay(request))
  }

  async play(request: AudioRequest) {
    this.stop()
    const id = this.run
    let error: unknown = new Error('沒有印尼語語音')
    for (const source of this.sources) {
      if (!source.canPlay(request)) continue
      try {
        return await source.play(request)
      } catch (e) {
        if (id !== this.run) return
        error = e
      }
    }
    throw error
  }

  stop() {
    this.run++
    for (const s of this.sources) s.stop()
  }
}
