import { expect, it, vi } from 'vitest'
import { FileSource, FirstAvailable, playbackRate, TtsSource } from '../src/features/audio/source.ts'

const prompt = { text: 'Ini buku besar.', audioFile: 'audio/test.mp3', slow: true }
const source = (play = vi.fn(async () => {})) => ({ canPlay: () => true, play, stop: vi.fn() })

it.each([
  ['file', 1, 0.7, 0.5],
  ['tts', 0.95, 0.55, 0.4],
] as const)('聽寫預設用原有慢速，慢速再放慢，其他練習不變（%s）', (kind, normal, slow, extraSlow) => {
  expect(playbackRate(kind, {})).toBe(normal)
  expect(playbackRate(kind, { slow: true })).toBe(slow)
  expect(playbackRate(kind, { dictation: true })).toBe(slow)
  expect(playbackRate(kind, { dictation: true, slow: true })).toBe(extraSlow)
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
