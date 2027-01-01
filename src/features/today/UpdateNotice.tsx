import { useSyncExternalStore } from 'react'
import { checkForUpdate, snapshot, subscribe } from './updates.ts'

/** 版本和聽寫音檔的狀態，放在「進度」。 */
export function UpdateNotice() {
  const { phase, audio } = useSyncExternalStore(subscribe, snapshot)
  const busy = phase === 'checking' || phase === 'installing'
  const message = {
    idle: audio || '印尼語日課',
    checking: '正在檢查版本……',
    installing: '正在更新……',
    waiting: '有新版本，學習進度會保留。',
    current: '已是最新版本',
    failed: '檢查失敗，請連網再試。',
    unsupported: '可連網做聽寫',
  }[phase]

  return (
    <div className="update-tools">
      <p role="status" className="hint">
        {message}
        {phase === 'current' && audio && <><br />{audio}</>}
      </p>
      <button type="button" className="text-button" disabled={busy} onClick={checkForUpdate}>
        {phase === 'waiting' ? '立即更新' : '檢查更新'}
      </button>
    </div>
  )
}

/** 「今日」只在有新版本時才提示。 */
export function UpdateBanner() {
  const { phase } = useSyncExternalStore(subscribe, snapshot)
  return phase === 'waiting' ? <UpdateNotice /> : null
}
