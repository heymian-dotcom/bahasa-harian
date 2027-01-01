/**
 * 聽寫語速。原聲每題快慢相差近一倍（每秒 5 至 9 個音節，初級短句反而最快），
 * 所以不用固定倍數，而是定好「每秒幾多個音節」，再逐題換算倍數。
 */
export const PACES = ['extraSlow', 'slow', 'medium', 'original'] as const
export type Pace = (typeof PACES)[number]

const TARGET = { extraSlow: 3, slow: 4, medium: 5 } as const

/** 再慢的話聲音會糊，不如改用「逐段聽」。 */
export const MIN_RATE = 0.5
const TYPICAL = 6.6

/** 裝置語音沒有量度過，用固定倍數。 */
export const TTS_RATE: Record<Pace, number> = { extraSlow: 0.4, slow: 0.55, medium: 0.75, original: 0.95 }

export function paceRate(pace: Pace, measured = TYPICAL): number {
  if (pace === 'original') return 1
  return Math.min(1, Math.max(MIN_RATE, Math.round((TARGET[pace] / measured) * 100) / 100))
}

/** 給用戶揀的三檔；「更慢」掣固定是 extraSlow。 */
export const isChoosable = (x: unknown): x is Exclude<Pace, 'extraSlow'> =>
  x === 'slow' || x === 'medium' || x === 'original'
