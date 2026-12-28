# 進度

## 完成
- A 計劃：目錄、資料流、schema 定案（`docs/PLAN.md`）。
- B 樣板：lib、驗證器、L0-01-2、L1-01；今日 → 上課 → 複習在 390px 實際走過。
- C 功能：查閱、進度、匯出匯入、離線、版本更新、深色模式，均在真瀏覽器實測。
- D 內容：L0 5 課 + L1 12 單元，共 41 課 328 詞；驗證器零錯誤，每課都在真瀏覽器由頭到尾走通。單元 1–12 和 L0 各經審校 agent 看過一輪。
- E 交付：`README.md`、`docs/CLIENT-GUIDE.md`、`docs/REVIEW.md`，build 成功。
- F 上線：公開倉庫 `heymian-dotcom/bahasa-harian`，推送 `main` 自動部署到 GitHub Pages。線上版已重測 41 課、離線、備份、隔日複習；build 內沒有 iOS 15 不支援的寫法。

## 未完成
- 標音（ê/é）已逐詞和 Wiktionary 資料比對，有條目的 171 個全部吻合；10 個無條目，KBBI 連不上。見 `docs/REVIEW.md` 附錄。
- `docs/REVIEW.md` 有 7 項要由母語者核對。
- 未在真 iPhone／Android 試過 TTS、錄音和加到主畫面。

## 決定
- 錯的那個詞若本身是另一個教過的詞（kami/kamu），即使只差一個字母也算錯。
- 「差少少」算過關，但 FSRS 記 Hard；跟讀不評分，不產生卡。
- 複習達 40 張上限時當日不學新課；一日分界是凌晨 4 點；每日排一課，可自行多學。
- 聽辨題只可用 `content/pairs.json` 內的詞對；複習時隨機抽一個來播。
- 句子的 ê/é 標音由詞庫推出，不逐句手寫。ê/é 是同形詞，TTS 分不出，所以用「聽完選標音」的填空題來練。
- `syllabus.json` 同時是課程目錄；未寫好的課不會出現在 App。
- 記者任務沿用六種題型，不另開新題型。
- 離線自寫 service worker，不用 `vite-plugin-pwa`；有新版本時由用戶按掣更新。
- L0 其餘 4 課由主對話寫（最考發音），單元 2–12 由 4 個初稿 agent 寫。
- iPhone 未加到主畫面時，「今日」會提示先加，因為瀏覽器和主畫面版本的進度分開儲存。

## 下一步
- L2（A2）：分配表已定（`content/syllabus.json`），標音已核對；逐課寫 `content/L2/`，見 `docs/PLAN.md` 最後一節。
- 用真手機試發音、錄音、加到主畫面，按結果修正。
- 請印尼語母語者核對 `docs/REVIEW.md`，改好後推送。
