/** 所有寫入進度的動作都集中在這裏。 */
import type { Exercise, Lesson } from '../lib/types.ts'
import type { Verdict } from '../lib/grade.ts'
import { newCard, recallOf, review, type Recall, type StoredCard } from '../lib/srs.ts'
import { db as defaultDb, type AppDb } from './db.ts'

/** 跟讀不評分，所以不產生複習卡。 */
export async function recordAnswer(
  exercise: Exercise,
  lesson: Lesson,
  verdict: Verdict,
  now = Date.now(),
  db: AppDb = defaultDb,
) {
  if (exercise.type === 'speak') return
  await db.transaction('rw', db.attempts, db.cards, async () => {
    await db.attempts.add({ at: now, ref: exercise.id, focus: exercise.focus, verdict })
    if (verdict !== 'wrong') return
    const card = newCard('exercise', exercise.id, lesson.id, now)
    if (!(await db.cards.get(card.id))) await db.cards.add(card)
  })
}

export async function saveStep(lessonId: string, step: number, now = Date.now()) {
  await defaultDb.transaction('rw', defaultDb.lessons, async () => {
    const row = await defaultDb.lessons.get(lessonId)
    await defaultDb.lessons.put({ startedAt: now, ...row, id: lessonId, step })
  })
}

/** 完成一課：每個新詞開一張卡。重做舊課不會重設已有的卡。 */
export async function completeLesson(lesson: Lesson, now = Date.now(), db: AppDb = defaultDb) {
  await db.transaction('rw', db.lessons, db.cards, async () => {
    const row = await db.lessons.get(lesson.id)
    await db.lessons.put({
      id: lesson.id,
      step: 0,
      startedAt: row?.startedAt ?? now,
      completedAt: row?.completedAt ?? now,
    })
    for (const word of lesson.words) {
      const card = newCard('word', word.id, lesson.id, now)
      if (!(await db.cards.get(card.id))) await db.cards.add(card)
    }
  })
}

export async function reviewWord(card: StoredCard, recall: Recall, now = Date.now()) {
  await defaultDb.cards.put(review(card, recall, now))
}

export async function reviewExercise(
  card: StoredCard,
  exercise: Exercise,
  verdict: Verdict,
  now = Date.now(),
) {
  await defaultDb.transaction('rw', defaultDb.cards, defaultDb.attempts, async () => {
    await defaultDb.attempts.add({ at: now, ref: exercise.id, focus: exercise.focus, verdict })
    await defaultDb.cards.put(review(card, recallOf(verdict), now))
  })
}

export async function setMeta(key: string, value: number | string | boolean) {
  await defaultDb.meta.put({ key, value })
}
