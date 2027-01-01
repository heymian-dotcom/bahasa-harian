import { markWords, type WordMark } from '../../lib/dictation.ts'

const SPOKEN = { near: '差一個字母', wrong: '不對', missing: '漏了', extra: '多了' } as const

/** 逐詞對照。hide 為真時只指出錯在哪裏，不寫出答案。 */
export function WordMarks({ expected, given, hide = false }: { expected: string; given: string; hide?: boolean }) {
  return (
    <p className="word-marks" lang="id">
      {markWords(expected, given).map((m, i) => (
        <Mark key={i} mark={m} hide={hide} />
      ))}
    </p>
  )
}

function Mark({ mark: { state, expected, given }, hide }: { mark: WordMark; hide: boolean }) {
  if (state === 'ok') return <span className="word-ok">{expected}</span>
  return (
    <span className={`word-${state}`}>
      <span className="sr-only" lang="zh-Hant-HK">{SPOKEN[state]}：</span>
      {given && <del>{given}</del>}
      {expected && (hide ? state === 'missing' && <ins aria-hidden="true">＿＿</ins> : <ins>{expected}</ins>)}
    </span>
  )
}
