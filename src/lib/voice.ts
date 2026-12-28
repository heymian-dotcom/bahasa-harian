export type VoiceLike = { lang: string; name: string; localService: boolean }

/** 只認印尼語：id / in（舊 Java 代碼）/ ind，連接符可以是 - 或 _。jv-ID、su-ID、ms-* 都不算。 */
export const isIndonesianLang = (lang: string): boolean =>
  /^(id|in|ind)([-_]|$)/i.test(lang.trim())

const score = (v: VoiceLike): number =>
  (/enhanced|premium|優質|增強|高品質/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0)

/** 揀印尼語 voice：優先高品質，其次離線可用。沒有就回傳 undefined，絕不用其他語言代替。 */
export function pickVoice<V extends VoiceLike>(voices: readonly V[]): V | undefined {
  return voices
    .filter((v) => isIndonesianLang(v.lang))
    .reduce<V | undefined>((best, v) => (!best || score(v) > score(best) ? v : best), undefined)
}
