import type { ReactNode } from 'react'

const isAndroid = () => /android/i.test(navigator.userAgent)

const IOS = (
  <section key="ios">
    <h3>iPhone／iPad</h3>
    <ol>
      <li>「設定」→「輔助使用」→「閲讀與朗讀」→「聲音」。<Menu>Settings → Accessibility → Read &amp; Speak → Voices</Menu></li>
      <li>iOS 18 或以前叫「朗讀內容」。<Menu>Spoken Content</Menu></li>
      <li>選「印尼文」，再下載一把聲音，有「較高質素」就選它。<Menu>Indonesian → Damayanti (Enhanced)</Menu></li>
      <li>下載完成後，把這個 App 完全關閉再打開。</li>
    </ol>
  </section>
)

const ANDROID = (
  <section key="android">
    <h3>Android</h3>
    <ol>
      <li>「設定」→「無障礙設定」→「文字轉語音輸出」；找不到就在設定裏搜尋「文字轉語音」。<Menu>Settings → Accessibility → Text-to-speech output</Menu></li>
      <li>引擎選 Google，按旁邊的齒輪，再按「安裝語音資料」。<Menu>Speech Recognition &amp; Synthesis from Google → Install voice data</Menu></li>
      <li>選「印尼文」並下載。<Menu>Indonesian (Indonesia)</Menu></li>
      <li>把這個 App 完全關閉再打開。</li>
    </ol>
  </section>
)

/** 手機可能用英文介面，所以附上英文選單名稱。 */
function Menu({ children }: { children: ReactNode }) {
  return <span className="menu-path" lang="en">{children}</span>
}

export function VoiceSteps() {
  return <div className="voice-steps">{isAndroid() ? [ANDROID, IOS] : [IOS, ANDROID]}</div>
}
