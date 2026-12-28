import { describe, expect, it } from 'vitest'
import { needsBackup, planToday, REVIEW_LIMIT, weakest, type Attempt } from '../src/lib/progress.ts'
import { DAY_MS, dayEnd, isDue, newCard, recallOf, review, showsIndonesianFirst } from '../src/lib/srs.ts'

const at = (day: number, hour: number) => new Date(2026, 0, day, hour).getTime()

describe('FSRS 排程', () => {
  it('一日的分界是凌晨 4 點', () => {
    expect(dayEnd(at(10, 9))).toBe(at(11, 4))
    expect(dayEnd(at(10, 2))).toBe(at(10, 4))
  })

  it('新卡當日不出現，次日全日都算到期', () => {
    const card = newCard('word', 'pagi', 'L0-01-2', at(10, 22))
    expect(isDue(card, at(10, 23))).toBe(false)
    expect(isDue(card, at(11, 3))).toBe(false)
    expect(isDue(card, at(11, 7))).toBe(true)
  })

  it('答對的間隔愈來愈長，忘記就縮短，但最少一日', () => {
    let card = newCard('word', 'pagi', 'L0-01-2', at(10, 9))
    const gaps: number[] = []
    let now = at(11, 9)
    for (let i = 0; i < 4; i++) {
      card = review(card, 'good', now)
      gaps.push(card.due - now)
      now = card.due
    }
    expect(gaps).toEqual([...gaps].sort((a, b) => a - b))
    expect(gaps[3]).toBeGreaterThan(gaps[0] as number)
    const lapsed = review(card, 'forgot', now)
    expect(lapsed.due - now).toBeGreaterThanOrEqual(DAY_MS)
    expect(lapsed.due - now).toBeLessThan(gaps[3] as number)
    expect(lapsed.fsrs.lapses).toBe(1)
  })

  it('有點難排得比記得早', () => {
    const card = newCard('word', 'pagi', 'L0-01-2', at(10, 9))
    expect(review(card, 'hard', at(11, 9)).due).toBeLessThanOrEqual(review(card, 'good', at(11, 9)).due)
  })

  it('兩個方向輪流；判分對應評級', () => {
    const card = newCard('word', 'pagi', 'L0-01-2', at(10, 9))
    expect(showsIndonesianFirst(card)).toBe(true)
    expect(showsIndonesianFirst(review(card, 'good', at(11, 9)))).toBe(false)
    expect([recallOf('correct'), recallOf('almost'), recallOf('wrong')]).toEqual(['good', 'hard', 'forgot'])
  })
})

describe('今日計劃和弱點', () => {
  it('複習太多就不學新課', () => {
    expect(planToday(0, true)).toMatchObject({ reviews: 0, newLesson: true })
    expect(planToday(12, true).minutes).toBeLessThanOrEqual(15)
    expect(planToday(REVIEW_LIMIT + 20, true)).toMatchObject({ reviews: REVIEW_LIMIT, newLesson: false })
  })

  it('列出錯誤率最高的 3 項，次數太少或全對不列', () => {
    const make = (focus: string, verdicts: string): Attempt[] =>
      [...verdicts].map((v, i) => ({
        at: i, ref: 'x', focus, verdict: v === 'x' ? 'wrong' : v === '~' ? 'almost' : 'correct',
      }))
    const list = weakest([
      ...make('p-b', 'xxx.'), ...make('t-d', '..x.'), ...make('r-l', 'xx..'),
      ...make('k-g', '~...'), ...make('n-ng', 'xx'), ...make('ny', '....'),
    ])
    expect(list.map((w) => w.focus)).toEqual(['p-b', 'r-l', 't-d'])
  })

  it('七日未備份才提醒，從未備份就由第一次學習起計', () => {
    expect(needsBackup(at(8, 9), undefined, undefined)).toBe(false)
    expect(needsBackup(at(8, 9), undefined, at(1, 9))).toBe(true)
    expect(needsBackup(at(8, 9), at(5, 9), at(1, 9))).toBe(false)
  })
})
