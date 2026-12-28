import { useCallback, useEffect, useRef, useState } from 'react'

export type RecorderState = 'idle' | 'recording' | 'recorded' | 'denied' | 'unsupported'

const supported = () =>
  typeof MediaRecorder !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia)

/** 跟讀錄音。只留在記憶體，離開題目就丟棄。 */
export function useRecorder() {
  const [state, setState] = useState<RecorderState>(() => (supported() ? 'idle' : 'unsupported'))
  const [url, setUrl] = useState<string>()
  const recorder = useRef<MediaRecorder | undefined>(undefined)

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const r = new MediaRecorder(stream)
      r.ondataavailable = (e) => chunks.push(e.data)
      r.onstop = () => {
        // 關掉咪高峰，否則 iOS 之後的播放會變得很細聲。
        stream.getTracks().forEach((t) => t.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })))
        setState('recorded')
      }
      recorder.current = r
      r.start()
      setState('recording')
    } catch {
      setState('denied')
    }
  }, [])

  const stop = useCallback(() => {
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])

  useEffect(() => stop, [stop])
  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url])

  return { state, url, start, stop }
}
