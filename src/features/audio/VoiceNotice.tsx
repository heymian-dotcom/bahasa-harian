import { useAudio } from './AudioProvider.tsx'
import { VoiceSteps } from './VoiceSteps.tsx'

/** 找不到印尼語語音時的說明。compact 用在練習中，steps 收起。 */
export function VoiceNotice({ compact = false }: { compact?: boolean }) {
  const { status } = useAudio()
  if (status !== 'missing') return null
  return (
    <section className="notice" aria-live="polite">
      <h2>這部裝置還未有印尼語語音</h2>
      <p>安裝後才可以聽發音和做聽力題。其他語言的語音會讀錯，所以不會用來代替。</p>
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
