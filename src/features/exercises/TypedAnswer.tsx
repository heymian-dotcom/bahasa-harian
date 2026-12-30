import { useState, type FormEvent } from 'react'

type Props = {
  label: string
  locked: boolean
  autoFocus?: boolean
  onSubmit: (value: string) => void
}

/** 打字題共用的輸入框。檢查掣緊貼輸入框，手機鍵盤升起時仍然看得到。 */
export function TypedAnswer({ label, locked, autoFocus = true, onSubmit }: Props) {
  const [value, setValue] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (value.trim()) onSubmit(value)
  }
  if (locked) return null
  return (
    <form className="typed" onSubmit={submit}>
      <input
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        lang="id"
        autoFocus={autoFocus}
        autoCapitalize="none"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
      />
      <button type="submit" className="button" disabled={!value.trim()}>檢查</button>
    </form>
  )
}
