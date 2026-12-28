/** 去掉 ê é 標音，還原正式拼寫。 */
export const stripMarks = (s: string): string =>
  s.replace(/[êé]/g, 'e').replace(/[ÊÉ]/g, 'E')

/** 判分用的正規化：忽略大小寫、標點、多餘空格；連字號當空格。 */
export const normalize = (s: string): string =>
  stripMarks(s.normalize('NFC'))
    .toLowerCase()
    .replace(/[-‐-―−]/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()

const TOKEN = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu

/** 取出句中的詞，保留大小寫；「anak-anak」算一個。 */
export const tokenize = (s: string): string[] => s.match(TOKEN) ?? []

export const mapTokens = (s: string, fn: (token: string) => string): string =>
  s.replace(TOKEN, fn)

export const hasE = (s: string): boolean => /e/i.test(s)

export const isCapitalized = (s: string): boolean => /^\p{Lu}/u.test(s)

export const capitalize = (s: string): string =>
  s.charAt(0).toUpperCase() + s.slice(1)

/** 搜尋用：忽略大小寫、標音和頭尾空格。 */
export const foldForSearch = (s: string): string =>
  stripMarks(s.normalize('NFC')).toLowerCase().trim()
