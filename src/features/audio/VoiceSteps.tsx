const isAndroid = () => /android/i.test(navigator.userAgent)

const IOS = (
  <section key="ios">
    <h3>iPhone／iPad</h3>
    <ol>
      <li>打開「設定」→「輔助使用」→「語音內容」（新版系統叫「閱讀與朗讀」）→「聲音」。</li>
      <li>選「印尼文」，再選一把聲音（例如 Damayanti），按下載。有「增強」版本就選增強版。</li>
      <li>下載完成後，把這個 App 完全關閉再打開。</li>
    </ol>
  </section>
)

const ANDROID = (
  <section key="android">
    <h3>Android</h3>
    <ol>
      <li>打開「設定」，搜尋「文字轉語音」（Text-to-speech）。</li>
      <li>引擎選「Google 語音辨識與合成」，按旁邊的齒輪 →「安裝語音資料」。</li>
      <li>選「印尼文（印尼）」並下載，然後把這個 App 完全關閉再打開。</li>
    </ol>
  </section>
)

export function VoiceSteps() {
  return <div className="voice-steps">{isAndroid() ? [ANDROID, IOS] : [IOS, ANDROID]}</div>
}
