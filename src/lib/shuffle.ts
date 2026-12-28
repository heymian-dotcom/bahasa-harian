/** Fisher–Yates；random 可注入以便測試。 */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j] as T, out[i] as T]
  }
  return out
}

/** 洗牌後不可剛好等於原次序（詞序重組不能一開始就排好）。 */
export function scramble(tokens: readonly string[], random?: () => number): string[] {
  const original = tokens.join(' ')
  for (let i = 0; i < 12; i++) {
    const out = shuffle(tokens, random)
    if (out.join(' ') !== original) return out
  }
  return [...tokens].reverse()
}
