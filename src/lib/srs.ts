import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs'
import type { Verdict } from './grade.ts'

/** 一日一次的用法不需要分鐘級步驟；當日重問由複習畫面處理。 */
const scheduler = fsrs({ enable_short_term: false, enable_fuzz: false, maximum_interval: 365 })

export type CardKind = 'word' | 'exercise'

/** 存進 IndexedDB 和備份的形式：日期一律用毫秒。 */
export type StoredCard = {
  id: string
  kind: CardKind
  ref: string
  lessonId: string
  due: number
  createdAt: number
  fsrs: Omit<Card, 'due' | 'last_review'> & { last_review?: number }
}

export const DAY_MS = 86_400_000
export const DAY_START_HOUR = 4

/** 「今日」的結束時刻：下一個本地時間凌晨 4 點。在此之前到期的都算今日。 */
export function dayEnd(now: number): number {
  const d = new Date(now)
  if (d.getHours() >= DAY_START_HOUR) d.setDate(d.getDate() + 1)
  d.setHours(DAY_START_HOUR, 0, 0, 0)
  return d.getTime()
}

export const isDue = (card: Pick<StoredCard, 'due'>, now: number): boolean =>
  card.due < dayEnd(now)

const pack = (card: Card): Pick<StoredCard, 'due' | 'fsrs'> => {
  const { due, last_review, ...rest } = card
  return {
    due: due.getTime(),
    fsrs: last_review ? { ...rest, last_review: last_review.getTime() } : rest,
  }
}

const unpack = ({ due, fsrs: f }: StoredCard): Card => {
  const { last_review, ...rest } = f
  return {
    ...rest,
    due: new Date(due),
    ...(last_review === undefined ? {} : { last_review: new Date(last_review) }),
  }
}

export const cardId = (kind: CardKind, ref: string): string =>
  `${kind === 'word' ? 'w' : 'x'}:${ref}`

/** 新卡次日才到期，免得剛學完又立即出現。 */
export function newCard(kind: CardKind, ref: string, lessonId: string, now: number): StoredCard {
  const base = pack(createEmptyCard(new Date(now)))
  return { id: cardId(kind, ref), kind, ref, lessonId, createdAt: now, ...base, due: dayEnd(now) }
}

export type Recall = 'forgot' | 'hard' | 'good'

const GRADES: Record<Recall, Grade> = {
  forgot: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
}

export const recallOf = (verdict: Verdict): Recall =>
  verdict === 'correct' ? 'good' : verdict === 'almost' ? 'hard' : 'forgot'

export function review(card: StoredCard, recall: Recall, now: number): StoredCard {
  const next = scheduler.next(unpack(card), new Date(now), GRADES[recall]).card
  return { ...card, ...pack(next) }
}

/** 單數次「印→粵」，雙數次「粵→印」，兩個方向輪流。 */
export const showsIndonesianFirst = (card: StoredCard): boolean => card.fsrs.reps % 2 === 0
