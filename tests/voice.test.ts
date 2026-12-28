import { expect, it } from 'vitest'
import { pickVoice } from '../src/lib/voice.ts'

const v = (lang: string, name = lang, localService = true) => ({ lang, name, localService })

it('認得各種印尼語代碼', () => {
  for (const lang of ['id-ID', 'id_ID', 'in-ID', 'in_ID', 'id', 'ID-id', 'ind-IDN']) {
    expect(pickVoice([v('en-US'), v(lang)])?.lang).toBe(lang)
  }
})

it('絕不用其他語言代替，包括馬來語、爪哇語、巽他語、印度的語言', () => {
  const others = ['ms-MY', 'jv-ID', 'su-ID', 'en-ID', 'en-IN', 'hi-IN', 'it-IT', 'zh-HK', 'inh', 'idb']
  expect(pickVoice(others.map((l) => v(l)))).toBeUndefined()
  expect(pickVoice([])).toBeUndefined()
})

it('優先高品質，其次離線語音', () => {
  const online = v('id-ID', 'Google Bahasa Indonesia', false)
  const local = v('id-ID', 'Damayanti')
  const enhanced = v('id-ID', 'Damayanti (Enhanced)')
  expect(pickVoice([online, local])).toBe(local)
  expect(pickVoice([online, local, enhanced])).toBe(enhanced)
})
