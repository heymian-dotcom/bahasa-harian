/**
 * node scripts/published-steps.ts：記低每一課的步驟次序（詞、題目），寫入 tests/published-steps.json。
 * 未做完的課只記住「第幾步」，所以已上線的課不可加減或調動步驟。只在加入新課時才重新產生。
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { lessonSteps } from '../src/lib/steps.ts'
import type { Lesson } from '../src/lib/types.ts'
import { readContent } from './read-content.ts'

export const signature = (lesson: Lesson): string =>
  lessonSteps(lesson)
    .map((s) => (s.kind === 'word' ? `w:${s.word.id}` : s.kind === 'exercise' ? `x:${s.exercise.id}` : s.kind))
    .join(' ')

if (process.argv[1] === import.meta.filename) {
  const lessons = Object.values(readContent().lessons) as Lesson[]
  const rows = lessons.map((l) => `  ${JSON.stringify(l.id)}: ${JSON.stringify(signature(l))}`)
  writeFileSync(join(import.meta.dirname, '..', 'tests', 'published-steps.json'), `{\n${rows.join(',\n')}\n}\n`)
  console.log(`tests/published-steps.json：${lessons.length} 課`)
}
