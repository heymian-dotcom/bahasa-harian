import type { AppDb } from '../../data/db.ts'
import { LESSON_MINUTES, planToday, WRITING_MINUTES, type TodayPlan } from '../../lib/progress.ts'
import { DAY_MS, dayEnd, type StoredCard } from '../../lib/srs.ts'
import type { Lesson } from '../../lib/types.ts'

export type Today = {
  plan: TodayPlan
  due: StoredCard[]
  next: Lesson | undefined
  /** 下一課已開始但未做完。 */
  started: boolean
  learnedToday: boolean
}

/** 今日要做甚麼：到期卡，加一課新課（今日已學過就不再排）。 */
export async function loadToday(db: AppDb, lessons: Lesson[], now: number): Promise<Today> {
  const end = dayEnd(now)
  const [due, rows] = await Promise.all([
    db.cards.where('due').below(end).sortBy('due'),
    db.lessons.toArray(),
  ])
  const done = new Set(rows.filter((r) => r.completedAt !== undefined).map((r) => r.id))
  const next = lessons.find((l) => !done.has(l.id))
  // 只看正課：做了專題，今日的新課仍然照排。
  const main = new Set(lessons.map((l) => l.id))
  const learnedToday = rows.some((r) => main.has(r.id) && (r.completedAt ?? 0) >= end - DAY_MS)
  return {
    plan: planToday(
      due.length,
      next !== undefined && !learnedToday,
      next?.journalistTask?.kind === 'write' ? WRITING_MINUTES : LESSON_MINUTES,
    ),
    due,
    next,
    started: (rows.find((r) => r.id === next?.id)?.step ?? 0) > 0,
    learnedToday,
  }
}
