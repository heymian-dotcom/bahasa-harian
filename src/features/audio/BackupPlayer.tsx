import { useEffect, useRef } from 'react'
import { useAudio } from './AudioProvider.tsx'
import { playbackRate, type AudioRequest } from './source.ts'

/** 即使網頁的 play() 被拒，仍可直接操作手機的播放器。 */
export function BackupPlayer({ src, pace, measured }: { src: string } & Pick<AudioRequest, 'pace' | 'measured'>) {
  const { playing, stop } = useAudio()
  const player = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    const audio = player.current
    if (!audio) return
    audio.defaultPlaybackRate = playbackRate('file', { pace, measured })
    audio.playbackRate = audio.defaultPlaybackRate
  }, [src, pace, measured])

  useEffect(() => {
    const audio = player.current
    if (playing) audio?.pause()
    return () => audio?.pause()
  }, [playing, src])

  return (
    <details className="backup-player" onToggle={(e) => {
      if (e.currentTarget.open) stop()
      else player.current?.pause()
    }}>
      <summary>聽不到聲音？用手機播放器</summary>
      <audio ref={player} controls playsInline preload="none" src={src} onPlay={stop} aria-label="題目音檔" />
      <p className="hint">播放時調高媒體音量，並檢查聲音有沒有傳到藍牙耳機。</p>
    </details>
  )
}
