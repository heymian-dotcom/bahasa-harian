import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { readContent } from '../scripts/read-content.ts'
import { signature } from '../scripts/published-steps.ts'
import { extraCourse, lessons, mainLessons } from '../src/data/content.ts'
import { AppDb } from '../src/data/db.ts'
import { completeLesson } from '../src/data/store.ts'
import { loadToday } from '../src/features/today/loadToday.ts'
import type { Lesson } from '../src/lib/types.ts'
import published from './published-steps.json'

it('已上線的課，詞、題目和步驟次序都沒有改動，進度才對得上', () => {
  const now = readContent().lessons as Record<string, Lesson>
  const byId = new Map(Object.values(now).map((l) => [l.id, signature(l)]))
  for (const [id, steps] of Object.entries(published)) expect(byId.get(id), id).toBe(steps)
})

it('專題不會排進每日課程', () => {
  const extra = extraCourse.flatMap((l) => l.units.flatMap((u) => u.lessons.map((x) => x.id)))
  expect(extra.length).toBeGreaterThan(0)
  expect(mainLessons.some((l) => extra.includes(l.id))).toBe(false)
  expect(lessons).toHaveLength(mainLessons.length + extra.length)
})

it('做完一課專題，今日的正課照舊；做完正課才算', async () => {
  const db = new AppDb('extra')
  const now = new Date(2027, 0, 2, 10).getTime()
  const extra = extraCourse[0]?.units[0]?.lessons[0] as Lesson
  await completeLesson(extra, now, db)
  expect(await loadToday(db, mainLessons, now)).toMatchObject({ plan: { newLesson: true }, learnedToday: false, next: mainLessons[0] })
  await completeLesson(mainLessons[0] as Lesson, now, db)
  expect(await loadToday(db, mainLessons, now)).toMatchObject({ plan: { newLesson: false }, learnedToday: true })
  await db.delete()
})
