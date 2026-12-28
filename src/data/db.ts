import Dexie, { type Table } from 'dexie'
import type { Attempt } from '../lib/progress.ts'
import type { StoredCard } from '../lib/srs.ts'

export type LessonRow = {
  id: string
  /** 未完成時記住做到第幾步，下次由這裏繼續。 */
  step: number
  startedAt: number
  completedAt?: number
}
export type MetaRow = { key: string; value: number | string | boolean }

export class AppDb extends Dexie {
  declare cards: Table<StoredCard, string>
  declare lessons: Table<LessonRow, string>
  declare attempts: Table<Attempt, number>
  declare meta: Table<MetaRow, string>

  constructor(name = 'indo-pwa') {
    super(name)
    this.version(1).stores({
      cards: 'id, due, lessonId',
      lessons: 'id, completedAt',
      attempts: '++id, at, focus',
      meta: 'key',
    })
  }
}

export const db = new AppDb()
