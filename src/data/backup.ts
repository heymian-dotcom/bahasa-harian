import { makeBackup, type Backup, type BackupData } from '../lib/backup.ts'
import { db as defaultDb, type AppDb } from './db.ts'

const LAST_BACKUP = 'lastBackup'

export async function exportBackup(now = Date.now(), db: AppDb = defaultDb): Promise<Backup> {
  const data = await db.transaction('r', db.tables, async (): Promise<BackupData> => ({
    cards: await db.cards.toArray(),
    lessons: await db.lessons.toArray(),
    attempts: await db.attempts.toArray(),
    meta: (await db.meta.toArray()).filter((m) => m.key !== LAST_BACKUP),
  }))
  return makeBackup(data, now)
}

export const markBackedUp = (now = Date.now(), db: AppDb = defaultDb) =>
  db.meta.put({ key: LAST_BACKUP, value: now })

/** 整份取代現有進度；同一個 transaction，失敗就維持原狀。 */
export async function importBackup(backup: Backup, db: AppDb = defaultDb) {
  const { cards, lessons, attempts, meta } = backup.data
  await db.transaction('rw', db.tables, async () => {
    await Promise.all(db.tables.map((t) => t.clear()))
    await db.cards.bulkAdd(cards)
    await db.lessons.bulkAdd(lessons)
    await db.attempts.bulkAdd(attempts)
    await db.meta.bulkAdd([
      ...meta.filter((m) => m.key !== LAST_BACKUP),
      { key: LAST_BACKUP, value: backup.exportedAt },
    ])
  })
}
