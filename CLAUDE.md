# 印尼語日課（PWA）

規格：`SPEC.md`（以它為準）。設計定案：`docs/PLAN.md`。目前進度：`docs/PROGRESS.md`，中斷後先讀它。

## 指令

- `npm run dev` / `npm run build` / `npm run preview`
- `npm run check`：型別 + 測試 + 內容驗證，成功只有一行
- `npm run validate:content`：只驗內容
- `node scripts/known-words.ts <課號>`：列出直到該課可用的詞
- `node scripts/collect-review.ts`：重新產生 `docs/REVIEW.md`
- `node scripts/published-steps.ts`：加了新課才跑；已上線的課不可加減或調動步驟

## 目錄

- `src/lib/`：純函數，不可引入 React、DOM、Dexie；用相對路徑加 `.ts` 副檔名（Node 直接執行）
- `src/data/`：內容載入、Dexie、寫入進度
- `src/features/<功能>/`：每個功能自成一格；共用元件在 `src/ui/`
- `content/`：課程內容；寫法見 `docs/CONTENT-GUIDE.md`

## 慣例

- 單檔不超過 250 行。
- 內容和程式分離：加新單元只改 `content/`。
- 介面文字用繁體中文，直接對學習者說話；例句翻譯用粵語口語。
- 含字母 e 的詞必須有 `pron`（ê = ə，é = 其餘）；`text` 永遠是正式拼寫。
- 印尼語沒把握就寫進該課 `needsReview`。
- 發音先播內置音檔（`public/speech/`，檔名由文字算出），播不到才用裝置的印尼語 voice；不可用其他語言代讀。
- 改了或新增了詞句，要按 `scripts/audio/speech.py` 開頭的說明產生音檔；測試會查有沒有漏。
- 新增依賴前先在 `docs/PLAN.md` 說明理由。
- 不要整批讀 `content/`；要統計就寫腳本。
- 測試只寫給容易出錯的純邏輯，不寫快照測試。
- commit 前跑 `npm run check`。
- 倉庫是公開的：不要寫入任何使用者的個人資料。
