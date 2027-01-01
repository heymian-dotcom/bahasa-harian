# 印尼語日課

給粵語母語者的印尼語學習 PWA，由發音到 B2，共 134 課，另有 12 課專題。沒有後端、沒有登入，進度只存在使用者的裝置；可離線使用。

網址：https://heymian-dotcom.github.io/bahasa-harian/

推送到 `main` 就會自動檢查、build 和部署（`.github/workflows/deploy.yml`）；檢查不通過就不會上線。

## 本機執行

需要 Node.js 22.18 或以上。

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # 型別 + 測試 + 內容驗證
npm run build      # 產生 dist/
npm run preview    # http://localhost:4173，試離線和安裝要用這個
```

用手機試：電腦和手機連同一個 Wi-Fi，跑 `npm run preview -- --host`，手機打開終端機顯示的網址。這樣可以試介面和發音，但離線、加到主畫面後的獨立視窗和錄音需要 HTTPS，要部署後才試得到。

## 部署到其他靜態網站

`dist/` 就是整個網站，放到任何提供 **HTTPS** 的靜態空間都可以，放在子目錄也不用改設定（路徑全部是相對的，路由用 `#`，不需要伺服器改寫規則）。

1. `npm ci && npm run check && npm run build`
2. 把 `dist/` 裏面的所有檔案上載。
   - Netlify、Cloudflare Pages、Vercel：build 指令填 `npm run build`，輸出目錄填 `dist`，Node 版本選 22。
   - 自己的伺服器：複製到網站目錄。
3. 若可以設定快取，令 `sw.js` 和 `index.html` 不被長期快取（`Cache-Control: no-cache`），`assets/` 可長期快取。
4. 用手機打開網址，按一個喇叭確認有聲，再加到主畫面，開飛行模式重開一次。

更新版本：重新 build 和上載。在「進度」按「檢查更新」，如見到「立即更新」就按一下。App 先更新程式，聽寫音檔分批下載，未齊時可以連網練習。按「檢查更新」亦會補下載缺少的音檔。

聽寫入口在「今日」的「聽寫」，也可直接打開 [dictation.html](https://heymian-dotcom.github.io/bahasa-harian/dictation.html)。自選練習有整句、填漏字、揀意思三種做法，可以只做學過的課或做錯的題。結果記在 `meta` 表的 `dictation.stats`，會跟備份匯出，不影響正課或複習排程。

「背單詞」入口亦在「今日」（`#/words`），有詞卡、選擇、串字，範圍可選學過的、常錯、相似詞或全部。記錄在 `meta` 表的 `words.stats`，不影響複習排程。

**網址定了就不要換。** 進度跟着網址儲存，換網域等於由零開始，要先匯出備份，再到新網址匯入。

## 交給使用者

- `docs/CLIENT-GUIDE.md`：加到主畫面、聲音、備份。
- `docs/REVIEW.md`：交付前最好先請印尼語母語者逐條核對。

## 修改內容

內容全部在 `content/`，加新單元不用改程式：

1. 在 `content/syllabus.json` 加單元和課的詞彙分配。
2. 按 `docs/CONTENT-GUIDE.md` 寫 `content/<級>/<課號>.json`。
3. `npm run validate:content` 到零錯誤，再 `node scripts/collect-review.ts` 更新待核對清單。

已發布的課號、詞 id、題目 id 不要改，學習進度靠它們對應。未做完的課只記住「第幾步」，所以已發布的課也**不可加減或調動詞和題目**；`tests/published.test.ts` 會攔住。只加新課時，跑 `node scripts/published-steps.ts` 更新清單。

專題放在 `content/X/`，在 `syllabus.json` 用 `after` 註明學完哪一課才夠詞彙。專題不會排進每日課程，也沒有合成音檔，所以不設聽寫和聽辨題。

聽寫的內置合成語音放在 `content/dictation/<題目 id>.mp3`，由 Supertonic 3（印尼語 `id`、F1）依照題目文字預先產生。改動聽寫原文時，記得一併更換對應音檔。Vite 會產生帶雜湊的網址，離線快取亦包含這些音檔。裝置不用安裝合成模型。

每題另有「逐段」版本，放在 `content/dictation-slow/`：同一段聲音分成幾小段，中間加停頓。`timing.json` 記住每段的時間和原聲語速（每秒音節數），App 靠它把各題調到差不多快。換了 `content/dictation/` 的音檔，就要按 `scripts/audio/align.py` 開頭的說明重新產生；測試會檢查逐段文字和原句是否一致。

單詞、例句、對話等其餘文字的音檔在 `public/speech/`，檔名由文字算出（`src/lib/speech.ts`），同樣由 Supertonic 3 產生。新增或改動詞句後，按 `scripts/audio/speech.py` 開頭的說明補產生；`npm run check` 會查有沒有漏。這批音檔播到才下載和快取。換了同一句的錄音，要改 `scripts/sw-template.js` 的 `SPEECH` 名稱，舊快取才會作廢。

換真人錄音：把音檔放進 `public/audio/`，在該詞或句加 `"audioFile": "audio/檔名.mp3"`。指定音檔優先於內置音檔。沒有音檔或播放失敗時，只會用裝置的印尼語語音。

架構見 `docs/PLAN.md`，規格見 `SPEC.md`。
