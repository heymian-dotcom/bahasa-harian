import type { Attempt } from './progress.ts'
import type { StoredCard } from './srs.ts'
import { arr, isRecord, num, obj, oneOf, str, type Check, type Problem } from './validate/shape.ts'

export const BACKUP_VERSION = 1
const APP = 'indo-pwa'

export type BackupData = {
  cards: StoredCard[]
  lessons: { id: string; step: number; startedAt: number; completedAt?: number }[]
  attempts: Attempt[]
  meta: { key: string; value: number | string | boolean }[]
}

export type Backup = { app: string; version: number; exportedAt: number; data: BackupData }

const scalar: Check = (v, path) =>
  ['number', 'string', 'boolean'].includes(typeof v) ? [] : [{ path, message: '格式不對' }]

const dataShape = obj({
  cards: arr(
    obj({
      id: str,
      kind: oneOf('word', 'exercise'),
      ref: str,
      lessonId: str,
      due: num,
      createdAt: num,
      // ts-fsrs 日後可能加欄位，所以只檢查排程必需的數字，其餘照收。
      fsrs: (v, path): Problem[] =>
        isRecord(v) && ['stability', 'difficulty', 'reps', 'lapses', 'state'].every((k) => num(v[k], '').length === 0)
          ? []
          : [{ path, message: '複習資料不完整' }],
    }),
  ),
  lessons: arr(obj({ id: str, step: num, startedAt: num }, { completedAt: num })),
  attempts: arr(
    obj({ at: num, ref: str, focus: str, verdict: oneOf('correct', 'almost', 'wrong') }, { id: num }),
  ),
  meta: arr(obj({ key: str, value: scalar })),
})

export const makeBackup = (data: BackupData, now: number): Backup => ({
  app: APP,
  version: BACKUP_VERSION,
  exportedAt: now,
  data,
})

export const backupFileName = (now: number): string => {
  const d = new Date(now)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `indo-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`
}

export type ParsedBackup = { ok: true; backup: Backup } | { ok: false; error: string }

/** 匯入前完整檢查一次；任何一處不對就整份拒絕，不會寫入一半。 */
export function parseBackup(text: string): ParsedBackup {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return { ok: false, error: '這個檔案不是有效的備份（讀不到內容）。' }
  }
  if (!isRecord(raw) || raw['app'] !== APP) {
    return { ok: false, error: '這不是本 App 匯出的備份檔。' }
  }
  if (typeof raw['version'] !== 'number' || raw['version'] > BACKUP_VERSION) {
    return { ok: false, error: '這份備份來自較新的版本，請先更新 App。' }
  }
  if (num(raw['exportedAt'], '').length || dataShape(raw['data'], '').length) {
    return { ok: false, error: '備份檔不完整或已損壞，沒有匯入任何資料。' }
  }
  return { ok: true, backup: raw as Backup }
}
