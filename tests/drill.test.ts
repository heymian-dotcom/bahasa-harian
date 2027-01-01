import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { lessons, wordById } from '../src/data/content.ts'
import { db } from '../src/data/db.ts'
import { countWeak, loadRound, saveWordResult, similarTo } from '../src/features/words/deck.ts'
import {
  addWordResult, afterAnswer, choicesFor, differentLetters, isWeak, looksLike, pickRound, readWordStats, sameMeaning, type Turn,
} from '../src/lib/drill.ts'
import { newCard } from '../src/lib/srs.ts'

const word = (id: string) => {
  const found = wordById(id)?.word
  if (!found) throw new Error(id)
  return found
}
const turns = (...ids: string[]): Turn[] => ids.map((id) => ({ id, left: 1, repeat: false }))

it('相似詞：差一個字母或對調才算，同義詞不算', () => {
  expect(looksLike(word('murah'), word('marah'))).toBe(true)
  expect(looksLike(word('marah'), word('ramah'))).toBe(true)
  expect(looksLike(word('mudah'), word('muda'))).toBe(true)
  expect(looksLike(word('udah'), word('sudah'))).toBe(false)
  expect(looksLike(word('murah'), word('malam'))).toBe(false)
  expect([...differentLetters('mudah', 'muda')]).toEqual([4])
  expect([...differentLetters('marah', 'ramah')]).toEqual([0, 2])
})

it('全部詞的選擇題都有四個不同意思的選項，包括答案', () => {
  const all = lessons.flatMap((l) => l.words)
  for (const w of all) {
    const options = choicesFor(w, similarTo(w), all)
    expect(options, w.id).toHaveLength(4)
    expect(options).toContain(w)
    expect(options.filter((o) => o !== w && sameMeaning(o, w)), w.id).toEqual([])
  }
})

it('答錯隔三張再問，要再答對兩次', () => {
  let q = afterAnswer(turns('a', 'b', 'c', 'd', 'e'), 'wrong')
  expect(q.map((t) => t.id)).toEqual(['b', 'c', 'd', 'a', 'e'])
  for (let i = 0; i < 3; i++) q = afterAnswer(q, 'right')
  q = afterAnswer(q, 'right')
  expect(q.map((t) => t.id)).toEqual(['e', 'a'])
  expect(afterAnswer(afterAnswer(q, 'right'), 'right')).toEqual([])
})

it('常錯：連續三次答對才移走，中途再錯就重新計', () => {
  let s = addWordResult({}, 'a', 'wrong', 1)
  for (const [outcome, weak] of [['right', true], ['right', true], ['wrong', true], ['right', true], ['right', true], ['right', false]] as const) {
    s = addWordResult(s, 'a', outcome, 2)
    expect(isWeak(s, 'a')).toBe(weak)
  }
  expect(readWordStats(JSON.stringify(s))).toEqual(s)
  expect(readWordStats('{"a":[1,2]}')).toEqual({})
})

it('一輪：常錯先出，再到未練過的，最後是最久沒練的', () => {
  const stats = { a: [1, 1, 0, 9], b: [1, 0, 1, 5], c: [1, 0, 1, 3] } as ReturnType<typeof readWordStats>
  expect(pickRound(['b', 'c', 'd', 'a'], stats, new Set(['a']), 4)).toEqual(['a', 'd', 'c', 'b'])
})

it('舊版複習時忘記過的詞會列入常錯，練習不改動複習卡', async () => {
  const card = newCard('word', 'murah', 'L1-04-1', 1)
  card.fsrs.lapses = 1
  await db.cards.add(card)
  expect((await loadRound('weak')).ids).toEqual(['murah'])
  await saveWordResult('murah', 'right')
  expect(await countWeak()).toBe(1)
  await saveWordResult('murah', 'right')
  await saveWordResult('murah', 'right')
  expect(await countWeak()).toBe(0)
  expect(await db.cards.get(card.id)).toEqual(card)
  expect((await loadRound('learned')).ids).toEqual([])
  expect((await loadRound('similar')).ids).toHaveLength(10)
})
