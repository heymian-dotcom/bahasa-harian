import { existsSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { FileSource, FirstAvailable, playbackRate, TtsSource } from '../src/features/audio/source.ts'
import { speechTexts } from '../scripts/audio/speech-list.ts'
import { lessons } from '../src/data/content.ts'
import { speechFile } from '../src/lib/speech.ts'

const prompt = { text: 'Ini buku besar.', audioFile: 'audio/test.mp3', slow: true }
const source = (play = vi.fn(async () => {})) => ({ canPlay: () => true, play, stop: vi.fn() })

it('一般播放沿用原有倍數', () => {
  expect(playbackRate('file', {})).toBe(1)
  expect(playbackRate('file', { slow: true })).toBe(0.7)
  expect(playbackRate('tts', {})).toBe(0.95)
  expect(playbackRate('tts', { slow: true })).toBe(0.55)
})

it('沒有印尼語語音仍可播放有音檔的題目', () => {
  const audio = new FirstAvailable(new FileSource(), new TtsSource(() => undefined))
  expect(audio.canPlay(prompt)).toBe(true)
  expect(audio.canPlay({ text: prompt.text })).toBe(false)
})

it('音檔成功就不會讀兩次，失敗才用同一速度讀同一句', async () => {
  const file = source()
  const voice = source()
  const audio = new FirstAvailable(file, voice)
  await audio.play(prompt)
  expect(voice.play).not.toHaveBeenCalled()

  file.play.mockRejectedValueOnce(new Error('載入失敗'))
  await audio.play(prompt)
  expect(voice.play).toHaveBeenCalledExactlyOnceWith(prompt)
})

it('換題後才收到上一題的錯誤，不會再讀上一題', async () => {
  const file = source()
  const voice = source()
  const audio = new FirstAvailable(file, voice)
  file.play.mockRejectedValueOnce(new Error('載入失敗'))
  const first = audio.play(prompt)
  await audio.play({ text: 'Enam kue.', audioFile: 'audio/next.mp3' })
  await first
  expect(voice.play).not.toHaveBeenCalled()
})

it('沒有可用後備時將播放錯誤交給畫面處理', async () => {
  const file = source()
  file.play.mockRejectedValueOnce(new Error('播放受限'))
  const audio = new FirstAvailable(file, new TtsSource(() => undefined))
  await expect(audio.play(prompt)).rejects.toThrow('播放受限')
})

it('全課程的詞和句子都有內置音檔', () => {
  const { words, sentences } = speechTexts(lessons)
  const missing = [...words, ...sentences].filter((t) => !existsSync(`public/${speechFile(t)}`))
  expect(missing).toEqual([])
})
