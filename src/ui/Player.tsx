import type { ReactNode } from 'react'
import { Icon } from './Icon.tsx'

type Props = {
  /** 0–1 */
  progress: number
  onClose: () => void
  onBack?: () => void
  children: ReactNode
}

/** 上課和複習共用的全螢幕框架：上面是進度，內容在中間。 */
export function Player({ progress, onClose, onBack, children }: Props) {
  return (
    <div className="player">
      <header className="player-bar">
        <button type="button" className="icon-button" onClick={onClose} aria-label="離開，進度會保留">
          <Icon name="close" />
        </button>
        <div
          className="player-progress"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-label="進度"
        >
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={onBack}
          disabled={!onBack}
          aria-label="上一步"
        >
          <Icon name="back" />
        </button>
      </header>
      <main className="player-body">{children}</main>
    </div>
  )
}
