/** 極簡結構檢查器：夠用來驗內容 JSON 和備份，免得多一個依賴。 */

export type Problem = { path: string; message: string }
export type Check = (value: unknown, path: string) => Problem[]

const fail = (path: string, message: string): Problem[] => [{ path, message }]

export const str: Check = (v, p) =>
  typeof v === 'string' && v.trim() !== '' ? [] : fail(p, '必須是非空字串')

export const num: Check = (v, p) =>
  typeof v === 'number' && Number.isFinite(v) ? [] : fail(p, '必須是數字')

export const anyString: Check = (v, p) => (typeof v === 'string' ? [] : fail(p, '必須是字串'))

export const oneOf =
  (...allowed: string[]): Check =>
  (v, p) =>
    typeof v === 'string' && allowed.includes(v) ? [] : fail(p, `必須是 ${allowed.join(' / ')}`)

export const arr =
  (item: Check, min = 0): Check =>
  (v, p) => {
    if (!Array.isArray(v)) return fail(p, '必須是陣列')
    const short = v.length < min ? fail(p, `最少要 ${min} 項`) : []
    return [...short, ...v.flatMap((x, i) => item(x, `${p}[${i}]`))]
  }

export const pair =
  (item: Check): Check =>
  (v, p) =>
    Array.isArray(v) && v.length === 2
      ? v.flatMap((x, i) => item(x, `${p}[${i}]`))
      : fail(p, '必須是兩項的陣列')

export const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

const join = (p: string, key: string) => (p ? `${p}.${key}` : key)

/** 不認識的欄位也算錯，可以捉到打錯的欄位名。 */
export const obj =
  (required: Record<string, Check>, optional: Record<string, Check> = {}): Check =>
  (v, p) => {
    if (!isRecord(v)) return fail(p, '必須是物件')
    const missing = Object.keys(required)
      .filter((k) => !(k in v))
      .flatMap((k) => fail(join(p, k), '缺少欄位'))
    const rest = Object.entries(v).flatMap(([k, value]) => {
      const check = required[k] ?? optional[k]
      return check ? check(value, join(p, k)) : fail(join(p, k), '不認識的欄位')
    })
    return [...missing, ...rest]
  }

export const record =
  (item: Check): Check =>
  (v, p) =>
    isRecord(v)
      ? Object.entries(v).flatMap(([k, x]) => item(x, join(p, k)))
      : fail(p, '必須是物件')

/** 依 type 欄位選擇檢查。 */
export const union =
  (variants: Record<string, Check>): Check =>
  (v, p) => {
    const type = isRecord(v) ? v['type'] : undefined
    const check = typeof type === 'string' ? variants[type] : undefined
    return check ? check(v, p) : fail(join(p, 'type'), `必須是 ${Object.keys(variants).join(' / ')}`)
  }
