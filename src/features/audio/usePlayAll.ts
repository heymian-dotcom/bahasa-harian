import { useCallback, useEffect, useRef, useState } from 'react'
import type { Sentence } from '../../lib/types.ts'
import { useAudio } from './AudioProvider.tsx'

/** 由頭到尾逐句播放；current 是正在讀的句子。離開畫面就停。 */
export function usePlayAll(lines: readonly Pick<Sentence, 'id' | 'audioFile'>[]) {
  const { play, stop, canPlay } = useAudio()
  const [current, setCurrent] = useState<number>()
  const run = useRef(0)
  useEffect(() => () => void run.current++, [])

  const start = useCallback(async () => {
    const me = ++run.current
    for (const [i, line] of lines.entries()) {
      if (run.current !== me) return
      setCurrent(i)
      // 中途按了其他喇叭，就讓那一句講完，不再接着播。
      if (!(await play({ text: line.id, audioFile: line.audioFile }))) break
    }
    if (run.current === me) setCurrent(undefined)
  }, [lines, play])

  const halt = useCallback(() => {
    run.current++
    stop()
    setCurrent(undefined)
  }, [stop])

  const first = lines[0]
  const available = first !== undefined && canPlay({ text: first.id, audioFile: first.audioFile })
  return { current, available, toggle: () => (current === undefined ? void start() : halt()) }
}
