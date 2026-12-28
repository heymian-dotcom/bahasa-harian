import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { go } from '../../ui/useRoute.ts'
import { needsBackup } from '../../lib/progress.ts'
import { useNow } from '../../ui/useNow.ts'

/** 七日未備份就在「今日」提醒。 */
export function BackupReminder() {
  const now = useNow()
  const show = useLive(async () => {
    const last = await db.meta.get('lastBackup')
    const first = await db.lessons.toCollection().first()
    return needsBackup(now, last?.value as number | undefined, first?.startedAt)
  }, [now])
  if (!show) return null
  return (
    <button type="button" className="notice notice-link" onClick={() => go('progress')}>
      已有七日未備份。進度只存在這部裝置，按這裏匯出一份。
    </button>
  )
}
