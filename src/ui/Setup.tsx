import type { ReactNode } from 'react'

/** 練習設定：平時收成一行，畫面只留題目。 */
export function Setup({ title, current, children }: { title: string; current: string; children: ReactNode }) {
  return (
    <details className="setup">
      <summary>
        <h1>{title}</h1>
        <span>{current}</span>
      </summary>
      <div>{children}</div>
    </details>
  )
}
