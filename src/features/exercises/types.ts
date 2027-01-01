import type { GradeResult } from '../../lib/grade.ts'
import type { Contrast } from '../../lib/types.ts'

export type ViewProps<X> = {
  exercise: X
  contrasts: Contrast[]
  /** 有結果之後畫面鎖定，只作顯示。 */
  result: GradeResult | undefined
  onAnswer: (result: GradeResult) => void
  /** 自選練習，不計入複習排程，所以可以改完再試。 */
  practice?: boolean
}
