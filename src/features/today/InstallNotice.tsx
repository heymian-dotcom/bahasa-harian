const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  // iPadOS 會自稱 Mac，但 Mac 沒有多點觸控。
  (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

const isInstalled = () =>
  matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true

/**
 * iPhone 的瀏覽器會清走一段時間沒有打開的網站資料，而且主畫面版本的進度是分開儲存的，
 * 所以要在開始學之前就加到主畫面。
 */
export function InstallNotice() {
  if (isInstalled() || !isIos()) return null
  return (
    <section className="notice">
      <h2>先加到主畫面，再開始學</h2>
      <p>在瀏覽器裏學的進度可能會被系統清走，也不會轉到主畫面的版本。</p>
      <details>
        <summary>怎樣加</summary>
        <div className="voice-steps">
          <ol>
            <li>用 Safari 打開這一頁，按「分享」掣。</li>
            <li>向下捲，按「加至主畫面」（Add to Home Screen）。</li>
            <li>以後都由主畫面的圖示打開。</li>
          </ol>
        </div>
      </details>
    </section>
  )
}
