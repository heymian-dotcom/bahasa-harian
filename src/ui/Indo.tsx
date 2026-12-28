import { lexicon } from '../data/content.ts'
import { pronOf } from '../lib/lexicon.ts'
import { hasE } from '../lib/text.ts'

/** 標音一行：ê 和 é 用顏色標出。 */
export function Pron({ text }: { text: string }) {
  return (
    <span className="pron" lang="id" aria-hidden="true">
      {text.split(/([êéÊÉ])/).map((part, i) =>
        /[êÊ]/.test(part) ? (
          <b key={i} className="e-schwa">{part}</b>
        ) : /[éÉ]/.test(part) ? (
          <b key={i} className="e-full">{part}</b>
        ) : (
          part
        ),
      )}
    </span>
  )
}

type Props = { text: string; pron?: string; size?: 'hero' | 'big' | 'normal' }

/** 印尼語文字：上面是正式拼寫；有 e 的話，下面加一行標音。 */
export function Indo({ text, pron, size = 'normal' }: Props) {
  const marked = hasE(text) ? (pron ?? pronOf(lexicon, text)) : pron
  return (
    <span className={`indo indo-${size}`}>
      <span className="indo-text" lang="id">{text}</span>
      {marked && marked !== text && <Pron text={marked} />}
    </span>
  )
}
