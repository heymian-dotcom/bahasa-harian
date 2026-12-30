import { expect, it } from 'vitest'
import { exerciseById, lessons } from '../src/data/content.ts'
import { FileSource } from '../src/features/audio/source.ts'

it('正課、自選練習和複習的聽寫題都有對應的音檔，不依賴裝置語音', () => {
  const files = new FileSource()
  const prompts = lessons
    .flatMap((lesson) => [...lesson.exercises, ...(lesson.journalistTask?.exercises ?? [])])
    .filter((x) => x.type === 'dictation')
  expect(prompts.length).toBeGreaterThan(0)
  for (const prompt of prompts) {
    expect(files.canPlay(prompt), prompt.id).toBe(true)
    expect(exerciseById(prompt.id)?.exercise).toBe(prompt)
  }
})
