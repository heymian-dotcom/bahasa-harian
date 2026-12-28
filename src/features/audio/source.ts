/** 聲音來源。有 audioFile 就播檔案，否則用裝置的印尼語 TTS。 */

export type AudioRequest = { text: string; audioFile?: string; slow?: boolean }

export interface AudioSource {
  canPlay(request: AudioRequest): boolean
  /** 播完或被停止時完成；播不到就 reject。 */
  play(request: AudioRequest): Promise<void>
  stop(): void
}

const SLOW_FILE_RATE = 0.7
const NORMAL_TTS_RATE = 0.95
const SLOW_TTS_RATE = 0.55

export class FileSource implements AudioSource {
  private current: { audio: HTMLAudioElement; finish: () => void } | undefined

  canPlay(request: AudioRequest) {
    return Boolean(request.audioFile)
  }

  play({ audioFile, slow }: AudioRequest) {
    this.stop()
    return new Promise<void>((resolve, reject) => {
      const audio = new Audio(audioFile)
      audio.playbackRate = slow ? SLOW_FILE_RATE : 1
      this.current = { audio, finish: resolve }
      audio.onended = () => resolve()
      audio.onerror = () => reject(new Error('音檔播放失敗'))
      audio.play().catch(reject)
    })
  }

  stop() {
    this.current?.audio.pause()
    this.current?.finish()
    this.current = undefined
  }
}

export class TtsSource implements AudioSource {
  /** iOS 會回收沒有引用的 utterance，令 onend 不觸發，所以要留住它。 */
  private current: SpeechSynthesisUtterance | undefined
  private readonly getVoice: () => SpeechSynthesisVoice | undefined

  constructor(getVoice: () => SpeechSynthesisVoice | undefined) {
    this.getVoice = getVoice
  }

  canPlay() {
    return this.getVoice() !== undefined
  }

  play({ text, slow }: AudioRequest) {
    const voice = this.getVoice()
    // 沒有印尼語 voice 就不出聲，絕不讓系統改用其他語言代讀。
    if (!voice) return Promise.reject(new Error('沒有印尼語語音'))
    this.stop()
    return new Promise<void>((resolve, reject) => {
      const u = new SpeechSynthesisUtterance(text)
      u.voice = voice
      u.lang = voice.lang.replace('_', '-')
      u.rate = slow ? SLOW_TTS_RATE : NORMAL_TTS_RATE
      u.onend = () => resolve()
      u.onerror = (e) =>
        e.error === 'canceled' || e.error === 'interrupted' ? resolve() : reject(new Error(e.error))
      this.current = u
      speechSynthesis.speak(u)
    })
  }

  stop() {
    // 沒有在讀就不要 cancel：部分瀏覽器會連緊接着的 speak 也一併取消。
    if (this.current && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel()
    this.current = undefined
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

/** 依次問每個來源，第一個播得到的負責播放。 */
export class FirstAvailable implements AudioSource {
  private readonly sources: AudioSource[]

  constructor(...sources: AudioSource[]) {
    this.sources = sources
  }

  canPlay(request: AudioRequest) {
    return this.sources.some((s) => s.canPlay(request))
  }

  play(request: AudioRequest) {
    this.stop()
    const source = this.sources.find((s) => s.canPlay(request))
    return source ? source.play(request) : Promise.reject(new Error('沒有印尼語語音'))
  }

  stop() {
    for (const s of this.sources) s.stop()
  }
}
