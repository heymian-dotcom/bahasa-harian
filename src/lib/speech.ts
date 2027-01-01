/** 每個詞和句子的內置音檔。檔名由文字算出，所以不用另外登記；改了文字就要重新產生。 */

/** cyrb53：53 位元雜湊，足夠分開幾千句。scripts/audio/speech-list.ts 用同一個函數。 */
export function speechName(text: string): string {
  let a = 0xdeadbeef
  let b = 0x41c6ce57
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i)
    a = Math.imul(a ^ c, 2654435761)
    b = Math.imul(b ^ c, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36)
}

export const speechFile = (text: string): string => `speech/${speechName(text)}.mp3`
