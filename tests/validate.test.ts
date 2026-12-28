import { describe, expect, it } from 'vitest'
import { addLessonEntries, emptyLexicon, pronOf, resolveToken } from '../src/lib/lexicon.ts'
import type { Lesson } from '../src/lib/types.ts'
import { validateCourse, type RawContent } from '../src/lib/validate/course.ts'
import { readContent } from '../scripts/read-content.ts'

const FILE = 'L0/L0-01-2.json'

/** 拿真內容做底，改壞一處，看驗證器捉不捉到。 */
function messages(break_: (lesson: Lesson, raw: RawContent) => void): string[] {
  const raw = structuredClone(readContent())
  break_(raw.lessons[FILE] as Lesson, raw)
  return validateCourse(raw).map((i) => `${i.path}: ${i.message}`)
}
const exercise = (lesson: Lesson, type: string) => lesson.exercises.find((x) => x.type === type) as never as Record<string, unknown>

describe('內容驗證', () => {
  it.each<[string, (l: Lesson, raw: RawContent) => void, RegExp]>([
    ['schema 欄位打錯', (l) => Object.assign(l.words[0] ?? {}, { yueBrige: 'x' }), /不認識的欄位/],
    ['重複 id', (l) => { (l.exercises[1] as { id: string }).id = l.exercises[0]?.id ?? '' }, /重複/],
    ['未教先用', (l) => { (l.dialogue[0] as { id: string }).id = 'Selamat pagi, Bapak.' }, /未教先用：「Selamat」/],
    ['含 e 而缺 pron', (_, raw) => {
      const word = (raw.syllabus as { units: { lessons: { words: { text: string; pron?: string }[] }[] }[] })
        .units[0]?.lessons[0]?.words.find((w) => w.text === 'besar')
      delete word?.pron
    }, /有 e 但缺 pron/],
    ['選項不包括答案', (l) => { exercise(l, 'fill')['answer'] = 'K' }, /不在選項內/],
    ['聽辨答案不在選項', (l) => { exercise(l, 'minimalPair')['answer'] = 'kopi' }, /不在選項內/],
    ['排序砌不出答案', (l) => { exercise(l, 'order')['tokens'] = ['ini', 'dua', 'buku', 'tua'] }, /砌不出答案/],
    ['新詞太少', (l) => { l.words.length = 5 }, /新詞要 6–8 個/],
    ['題目太少', (l) => { l.exercises.length = 7 }, /題目要 8–12 條/],
    ['粵語翻譯寫成書面語', (l) => { (l.dialogue[0] as { yue: string }).yue = '這是咖啡。' }, /書面語/],
    ['簡體字', (l) => { l.grammar.explain = '印尼语' }, /簡體字/],
  ])('%s', (_, break_, expected) => {
    expect(messages(break_).join('\n')).toMatch(expected)
  })
})

describe('標音推導', () => {
  const lex = emptyLexicon([{ text: 'Dewi', pron: 'Déwi' }])
  addLessonEntries(lex, {
    words: [{ text: 'teman', pron: 'têman' }, { text: 'anak' }, { text: 'terima kasih', pron: 'têrima kasih' }],
    forms: [{ text: '-nya', yue: '佢嘅' }],
  })

  it('由詞庫推出整句標音，保留大寫和標點', () => {
    expect(pronOf(lex, 'Terima kasih, teman Dewi!')).toBe('Têrima kasih, têman Déwi!')
    expect(pronOf(lex, 'Anak saya')).toBeUndefined()
  })

  it('認得已教的詞綴和重疊詞，人名要大寫才算', () => {
    expect(resolveToken(lex, 'temannya')).toBe('têmannya')
    expect(resolveToken(lex, 'anak-anak')).toBe('anak-anak')
    expect(resolveToken(lex, 'dewi')).toBeUndefined()
    expect(resolveToken(lex, 'berteman')).toBeUndefined()
  })
})
