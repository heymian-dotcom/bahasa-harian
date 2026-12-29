import { useAudio } from './AudioProvider.tsx'
import { VoiceSteps } from './VoiceSteps.tsx'

/** 找不到印尼語語音時的說明。compact 用在練習中，steps 收起。 */
export function VoiceNotice({ compact = false }: { compact?: boolean }) {
  const { status } = useAudio()
  if (status !== 'missing') return null
  return (
    <section className="notice" aria-live="polite">
      <h2>這部裝置還未有印尼語語音</h2>
      <p>聽寫有內置音檔，可以照常做。要聽其他發音，請安裝印尼語語音。</p>
      {compact ? (
        <details>
          <summary>安裝步驟</summary>
          <VoiceSteps />
        </details>
      ) : (
        <VoiceSteps />
      )}
    </section>
  )
}
