import type { Verdict } from './grade.ts'
import { DAY_MS } from './srs.ts'

export type Attempt = { id?: number; at: number; ref: string; focus: string; verdict: Verdict }

export type WeakPoint = { focus: string; attempts: number; errorRate: number }

const RECENT = 20
const MIN_ATTEMPTS = 3

const penalty: Record<Verdict, number> = { correct: 0, almost: 0.5, wrong: 1 }

/** 每個焦點只看最近 20 次，錯誤率最高的排先；次數太少或從未錯的不列。 */
export function weakest(attempts: readonly Attempt[], limit = 3): WeakPoint[] {
  const byFocus = new Map<string, Attempt[]>()
  for (const a of attempts) {
    const list = byFocus.get(a.focus)
    if (list) list.push(a)
    else byFocus.set(a.focus, [a])
  }
  return [...byFocus]
    .map(([focus, list]) => {
      const recent = [...list].sort((a, b) => b.at - a.at).slice(0, RECENT)
      const lost = recent.reduce((sum, a) => sum + penalty[a.verdict], 0)
      return { focus, attempts: recent.length, errorRate: lost / recent.length }
    })
    .filter((w) => w.attempts >= MIN_ATTEMPTS && w.errorRate > 0)
    .sort((a, b) => b.errorRate - a.errorRate || b.attempts - a.attempts)
    .slice(0, limit)
}

export const REVIEW_LIMIT = 40
const SECONDS_PER_REVIEW = 10
export const LESSON_MINUTES = 11
/** 有寫稿任務的課要多預時間。 */
export const WRITING_MINUTES = 21

export type TodayPlan = { reviews: number; newLesson: boolean; minutes: number }

/** 約 15 分鐘：先複習，複習量大就當日不學新課。 */
export function planToday(
  due: number,
  hasNextLesson: boolean,
  lessonMinutes = LESSON_MINUTES,
): TodayPlan {
  const reviews = Math.min(due, REVIEW_LIMIT)
  const reviewMinutes = (reviews * SECONDS_PER_REVIEW) / 60
  const newLesson = hasNextLesson && reviews < REVIEW_LIMIT
  const minutes = Math.ceil(reviewMinutes + (newLesson ? lessonMinutes : 0))
  return { reviews, newLesson, minutes }
}

export const BACKUP_REMINDER_DAYS = 7

/** 從未備份的話，由第一次有進度那天起計。 */
export function needsBackup(now: number, lastBackup?: number, firstActivity?: number): boolean {
  const since = lastBackup ?? firstActivity
  return since !== undefined && now - since >= BACKUP_REMINDER_DAYS * DAY_MS
}
