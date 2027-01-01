import { useCallback, useEffect, useState } from 'react'
import { mainLessons } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import { go } from '../../ui/useRoute.ts'
import { LessonPlayer } from '../lesson/LessonPlayer.tsx'
import { ReviewSession } from '../review/ReviewSession.tsx'
import { loadToday, type Today } from './loadToday.ts'

/** 「開始」掣：先複習，再上新課。計劃在開始一刻定好，中途不變。 */
export function TodaySession() {
  const [today, setToday] = useState<Today>()
  const [reviewed, setReviewed] = useState(false)
  const exit = useCallback(() => go(''), [])
  const afterReview = useCallback(() => setReviewed(true), [])

  useEffect(() => {
    void loadToday(db, mainLessons, Date.now()).then(setToday)
  }, [])

  const cards = today?.due.slice(0, today.plan.reviews) ?? []
  const lesson = today?.plan.newLesson ? today.next : undefined
  const reviewing = cards.length > 0 && !reviewed
  const finished = today !== undefined && !reviewing && !lesson
  useEffect(() => {
    if (finished) exit()
  }, [finished, exit])

  if (!today || finished) return null
  if (reviewing) return <ReviewSession cards={cards} onExit={exit} onDone={afterReview} />
  return lesson ? <LessonPlayer lesson={lesson} onExit={exit} /> : null
}
