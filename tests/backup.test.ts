import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it } from 'vitest'
import { exportBackup, importBackup, markBackedUp } from '../src/data/backup.ts'
import { AppDb } from '../src/data/db.ts'
import { completeLesson, recordAnswer } from '../src/data/store.ts'
import { backupFileName, parseBackup } from '../src/lib/backup.ts'
import { review } from '../src/lib/srs.ts'
import type { Lesson } from '../src/lib/types.ts'
import { readContent } from '../scripts/read-content.ts'

const lesson = readContent().lessons['L0/L0-01-2.json'] as Lesson
const NOW = new Date(2026, 0, 10, 9).getTime()
const open: AppDb[] = []
const makeDb = (name: string) => {
  const db = new AppDb(name)
  open.push(db)
  return db
}
afterEach(async () => {
  for (const db of open.splice(0)) await db.delete()
})

async function studied(name: string) {
  const db = makeDb(name)
  const [wrong, right] = lesson.exercises
  if (wrong) await recordAnswer(wrong, lesson, 'wrong', NOW, db)
  if (right) await recordAnswer(right, lesson, 'correct', NOW, db)
  await completeLesson(lesson, NOW, db)
  const first = await db.cards.toCollection().first()
  if (first) await db.cards.put(review(first, 'good', NOW + 86_400_000))
  return db
}

const dump = async (db: AppDb) => ({
  cards: await db.cards.toArray(),
  lessons: await db.lessons.toArray(),
  attempts: await db.attempts.toArray(),
})

describe('備份', () => {
  it('答錯的題和本課新詞都變成卡，重做不會重複或重設', async () => {
    const db = await studied('a')
    expect(await db.cards.count()).toBe(lesson.words.length + 1)
    const before = await db.cards.toArray()
    await completeLesson(lesson, NOW + 5 * 86_400_000, db)
    expect(await db.cards.toArray()).toEqual(before)
  })

  it('匯出再匯入到另一部裝置，進度完全一致', async () => {
    const source = await studied('b')
    const text = JSON.stringify(await exportBackup(NOW, source))
    const parsed = parseBackup(text)
    if (!parsed.ok) throw new Error(parsed.error)
    const target = await studied('c')
    await recordAnswer(lesson.exercises[2] as never, lesson, 'wrong', NOW, target)
    await importBackup(parsed.backup, target)
    expect(await dump(target)).toEqual(await dump(source))
    expect((await target.meta.get('lastBackup'))?.value).toBe(NOW)
  })

  it('上次備份的時間不會混入備份內容', async () => {
    const db = await studied('d')
    await markBackedUp(NOW, db)
    expect((await exportBackup(NOW, db)).data.meta).toEqual([])
  })

  it('壞檔、別的 App、新版本、缺資料都拒絕', async () => {
    const good = await exportBackup(NOW, await studied('e'))
    const errors = [
      '不是 JSON',
      JSON.stringify({ app: 'other', version: 1 }),
      JSON.stringify({ ...good, version: 99 }),
      JSON.stringify({ ...good, data: { ...good.data, cards: [{ id: 'w:x' }] } }),
      JSON.stringify({ ...good, data: { cards: [] } }),
    ].map((t) => parseBackup(t))
    expect(errors.every((r) => !r.ok)).toBe(true)
    expect(backupFileName(NOW)).toBe('indo-backup-2026-01-10.json')
  })
})
