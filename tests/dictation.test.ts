import { expect, it } from 'vitest'
import { clipOf, exerciseById } from '../src/data/content.ts'
import { prompts } from '../src/features/exercises/practice.ts'
import { FileSource } from '../src/features/audio/source.ts'
import { addResult, clozeOf, markWords, meaningOptions, needsRetry, readStats } from '../src/lib/dictation.ts'
import { MIN_RATE, paceRate } from '../src/lib/pace.ts'
import { normalize } from '../src/lib/text.ts'

const brief = (expected: string, given: string) =>
  markWords(expected, given).map((m) => `${m.state}:${m.expected ?? ''}/${m.given ?? ''}`).join(' ')

it('每題都有整句和逐段音檔，逐段的文字合起來就是原句', () => {
  const files = new FileSource()
  expect(prompts).toHaveLength(260)
  for (const { exercise } of prompts) {
    expect(files.canPlay(exercise), exercise.id).toBe(true)
    expect(exerciseById(exercise.id)?.exercise).toBe(exercise)
    const clip = clipOf(exercise.id)
    expect(clip?.parts.map((p) => p[2]).join(' '), exercise.id).toBe(exercise.text)
    let last = 0
    for (const [start, end] of clip?.parts ?? []) {
      expect(start).toBeGreaterThanOrEqual(last)
      expect(end).toBeGreaterThan(start)
      last = end
    }
  }
})

it('不論原聲快慢，同一檔語速聽起來差不多快', () => {
  expect(paceRate('slow', 8) * 8).toBeCloseTo(4, 1)
  expect(paceRate('slow', 5.5) * 5.5).toBeCloseTo(4, 1)
  expect(paceRate('extraSlow', 9.2)).toBe(MIN_RATE)
  expect(paceRate('medium', 4)).toBe(1)
  expect(paceRate('original', 9.2)).toBe(1)
  for (const { exercise } of prompts) {
    const pace = clipOf(exercise.id)?.pace
    expect(paceRate('extraSlow', pace)).toBeLessThanOrEqual(paceRate('slow', pace))
    expect(paceRate('slow', pace)).toBeLessThan(paceRate('medium', pace))
  }
})

it('逐詞指出錯在哪裏', () => {
  expect(brief('Saya tidak tahu.', 'saya tida tau')).toBe('ok:saya/saya near:tidak/tida near:tahu/tau')
  expect(brief('Dia memakai sepatu putih.', 'dia sepatu puti')).toBe('ok:dia/dia missing:memakai/ ok:sepatu/sepatu near:putih/puti')
  expect(brief('Apa kabar?', 'apa apa kabar')).toBe('extra:/apa ok:apa/apa ok:kabar/kabar')
})

it('填漏字和揀意思：每題都砌得回原句，而且只有一個正確選項', () => {
  const list = prompts.map((p) => p.exercise)
  prompts.forEach(({ exercise, lesson }, i) => {
    const { before, answer, after } = clozeOf(exercise.id, exercise.text, new Set(lesson.words.map((w) => normalize(w.text))))
    expect(before + answer + after).toBe(exercise.text)
    const options = meaningOptions(list, i)
    expect(new Set(options).size).toBe(3)
    expect(options).toContain(exercise.yue)
  })
})

it('練習記錄：壞資料當作沒有，再做對了就不用重做', () => {
  expect(readStats('{壞')).toEqual({})
  expect(readStats('{"a":[1,2,3],"b":"x"}')).toEqual({ a: [1, 2, 3] })
  const wrong = addResult({}, 'a', 'wrong', 1)
  expect(needsRetry(wrong, 'a')).toBe(true)
  expect(needsRetry(addResult(wrong, 'a', 'correct', 2), 'a')).toBe(false)
})
