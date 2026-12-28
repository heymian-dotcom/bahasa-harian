/** 語言層面的程式檢查：標音、簡體字、粵語口語。 */

import { hasE, normalize, stripMarks } from '../text.ts'

/** 有 e 就必須有標音，而且標音去掉記號後要等於拼寫、不可剩下未標的 e。 */
export function pronProblem(text: string, pron: string | undefined): string | undefined {
  if (!hasE(text)) {
    return pron !== undefined && stripMarks(pron) === text ? '沒有 e 也沒有例外讀音，毋須填 pron' : undefined
  }
  if (pron === undefined) return `「${text}」有 e 但缺 pron`
  if (hasE(pron)) return `pron「${pron}」有未標明的 e（要用 ê 或 é）`
  if (normalize(pron) !== normalize(text)) return `pron「${pron}」和拼寫「${text}」不符`
  return undefined
}

/** 只列簡繁不同形、而且不會在繁體文中出現的常用簡體字。 */
const SIMPLIFIED =
  /[们这说吗时会来对个学习问题应该为没关国见书买卖东车门间开长写读听语词谁让还过边远运进选电话气爱亲师岁钱钟银铁错号员觉广庆归录处备复头夺奖妇孙宁实宝将层属帮带]/

export function simplifiedProblem(text: string): string | undefined {
  const hit = text.match(SIMPLIFIED)
  return hit ? `疑似簡體字「${hit[0]}」` : undefined
}

const WRITTEN_CHINESE = /的|這|嗎|們|沒有|什麼|怎麼|哪|他|她|是(?!否|但)/
const COLLOQUIAL_SAFE = /的士|目的|的確|但是|於是|是非|是日|其他|吉他|他加祿|巴士的/g

/** 翻譯要用粵語口語；見到書面語標記就報錯。 */
export function writtenChineseProblem(yue: string): string | undefined {
  const hit = yue.replace(COLLOQUIAL_SAFE, '').match(WRITTEN_CHINESE)
  return hit ? `粵語翻譯出現書面語「${hit[0]}」` : undefined
}
