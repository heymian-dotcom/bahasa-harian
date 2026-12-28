import { describe, expect, it } from 'vitest'
import { gradeExact, gradeTyped } from '../src/lib/grade.ts'
import type { Contrast } from '../src/lib/types.ts'

const pb: Contrast[] = [['p', 'b']]

describe('gradeTyped', () => {
  it('忽略大小寫、標點、多餘空格和 ê é', () => {
    expect(gradeTyped('  selamat   PAGI bapak ', ['Selamat pagi, Bapak!']).verdict).toBe('correct')
    expect(gradeTyped('bêlum', ['Belum.']).verdict).toBe('correct')
    expect(gradeTyped('anak anak', ['Anak-anak.']).verdict).toBe('correct')
  })

  it('接受 accept 內任何一個答案', () => {
    expect(gradeTyped('itu siapa', ['Siapa itu?', 'Itu siapa?']).verdict).toBe('correct')
  })

  it('差一個字母算差少少，並指出位置', () => {
    const typo = gradeTyped('selamet pagi', ['Selamat pagi'], pb)
    expect(typo).toMatchObject({ verdict: 'almost', edit: { kind: 'replace', expectedIndex: 5, givenIndex: 5 } })
    expect(gradeTyped('selama pagi', ['Selamat pagi'], pb).edit).toMatchObject({ kind: 'missing', expectedIndex: 6 })
    expect(gradeTyped('selamatt pagi', ['Selamat pagi'], pb)).toMatchObject({ verdict: 'almost', edit: { kind: 'extra' } })
    expect(gradeTyped('terimakasih', ['Terima kasih'], pb).verdict).toBe('almost')
  })

  it('差兩個字母就算錯', () => {
    expect(gradeTyped('selemet pagi', ['Selamat pagi'], pb).verdict).toBe('wrong')
  })

  it('錯在本課對立音就算錯；不是本課的對立音仍是差少少', () => {
    expect(gradeTyped('selamat bagi', ['Selamat pagi'], pb)).toMatchObject({ verdict: 'wrong', reason: 'contrast' })
    expect(gradeTyped('selamat bagi', ['Selamat pagi'], [['t', 'd']]).verdict).toBe('almost')
  })

  it('對立音可以是多個字母，或者「漏了一個音」', () => {
    expect(gradeTyped('asin', ['asing'], [['n', 'ng']]).reason).toBe('contrast')
    expect(gradeTyped('banak', ['banyak'], [['ny', 'n']]).reason).toBe('contrast')
    expect(gradeTyped('ruma', ['rumah'], [['h', '']]).reason).toBe('contrast')
    expect(gradeTyped('duah', ['dua'], [['h', '']]).reason).toBe('contrast')
  })

  it('打成另一個教過的詞就算錯', () => {
    const known = new Set(['kami', 'kamu', 'saya'])
    expect(gradeTyped('kamu guru', ['Kami guru'], [], known)).toMatchObject({ verdict: 'wrong', reason: 'otherWord' })
    expect(gradeTyped('kamii guru', ['Kami guru'], [], known).verdict).toBe('almost')
  })

  it('錯的時候和最接近的答案比較', () => {
    expect(gradeTyped('itu siapu', ['Siapa itu?', 'Itu siapa?']).expected).toBe('itu siapa')
  })
})

describe('gradeExact', () => {
  it('只分對錯', () => {
    expect(gradeExact('Nama saya Maya', ['Nama saya Maya.']).verdict).toBe('correct')
    expect(gradeExact('Saya nama Maya', ['Nama saya Maya.']).verdict).toBe('wrong')
  })
})
