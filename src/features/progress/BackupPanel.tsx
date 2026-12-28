import { useRef, useState } from 'react'
import { exportBackup, importBackup, markBackedUp } from '../../data/backup.ts'
import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { backupFileName, parseBackup, type Backup } from '../../lib/backup.ts'
import { saveFile } from './saveFile.ts'

const formatDate = (t: number) =>
  new Date(t).toLocaleDateString('zh-HK', { year: 'numeric', month: 'long', day: 'numeric' })

export function BackupPanel() {
  const last = useLive(async () => (await db.meta.get('lastBackup'))?.value ?? null)
  const file = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<Backup>()
  const [message, setMessage] = useState<string>()

  const save = async () => {
    const now = Date.now()
    const backup = await exportBackup(now)
    if (await saveFile(backupFileName(now), JSON.stringify(backup))) {
      await markBackedUp(now)
      setMessage('已匯出。請把檔案存到雲端硬碟或電郵給自己。')
    }
  }
  const pick = async (picked: File | undefined) => {
    if (!picked) return
    const result = parseBackup(await picked.text())
    setPending(result.ok ? result.backup : undefined)
    setMessage(result.ok ? undefined : result.error)
    if (file.current) file.current.value = ''
  }
  const restore = async () => {
    if (!pending) return
    await importBackup(pending)
    setPending(undefined)
    setMessage('已匯入，進度和備份時一樣。')
  }

  return (
    <section className="backup">
      <h2>備份</h2>
      <p>
        進度只存在這部裝置。
        {typeof last === 'number' ? `上次備份：${formatDate(last)}。` : last === null ? '還未備份過。' : ''}
      </p>
      <div className="backup-actions">
        <button type="button" className="button" onClick={() => void save()}>匯出備份</button>
        <button type="button" className="button button-quiet" onClick={() => file.current?.click()}>匯入備份</button>
      </div>
      <input
        ref={file}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={(e) => void pick(e.target.files?.[0])}
      />
      {pending && (
        <div className="notice">
          <p>
            這份備份在 {formatDate(pending.exportedAt)} 匯出，有{' '}
            {pending.data.lessons.filter((l) => l.completedAt !== undefined).length} 課、
            {pending.data.cards.length} 張卡。匯入會取代這部裝置現有的進度。
          </p>
          <div className="backup-actions">
            <button type="button" className="button" onClick={() => void restore()}>取代並匯入</button>
            <button type="button" className="button button-quiet" onClick={() => setPending(undefined)}>取消</button>
          </div>
        </div>
      )}
      {message && <p role="status">{message}</p>}
    </section>
  )
}
