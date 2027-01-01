import { useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react'

type Props = {
  label: string
  locked: boolean
  autoFocus?: boolean
  /** 句子較長時用兩行，打完的字全部看得到。 */
  long?: boolean
  onSubmit: (value: string) => void
}

/** 打字題共用的輸入框。檢查掣緊貼輸入框，手機鍵盤升起時仍然看得到。 */
export function TypedAnswer({ label, locked, autoFocus = true, long, onSubmit }: Props) {
  const [value, setValue] = useState('')
  const submit = (e: FormEvent | KeyboardEvent) => {
    e.preventDefault()
    if (value.trim()) onSubmit(value)
  }
  if (locked) return null
  const field = {
    'aria-label': label,
    placeholder: label,
    value,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(e.target.value),
    lang: 'id',
    autoFocus,
    autoCapitalize: 'none',
    autoComplete: 'off',
    autoCorrect: 'off',
    spellCheck: false,
    enterKeyHint: 'done',
  } as const
  return (
    <form className="typed" onSubmit={submit}>
      {long ? (
        <textarea {...field} rows={2} onKeyDown={(e) => e.key === 'Enter' && !e.nativeEvent.isComposing && submit(e)} />
      ) : (
        <input {...field} />
      )}
      <button type="submit" className="button" disabled={!value.trim()}>檢查</button>
    </form>
  )
}
