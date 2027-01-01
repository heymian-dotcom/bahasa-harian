# 計劃

規格在 `SPEC.md`，本檔只記錄實作上的定案。

## 目錄

```
content/
  syllabus.json        課程次序 + 每課詞彙分配表（App 的課程目錄也由它產生）
  focus.json           練習焦點（音、語法點）的代號和名稱，用來算「最弱 3 項」
  names.json           可在例句出現的人名地名（不算「未教先用」）
  notes.json           每課的教學重點，給寫內容的人看，App 不讀取
  pairs.json           已核對的最小對立詞庫，聽辨題只可由這裡取
  L0/<lessonId>.json   一課一檔
  L1/<lessonId>.json
scripts/
  check.mjs            型別 + 測試 + 內容，成功一行，失敗頭 30 個錯誤
  validate-content.ts  讀檔後交給 src/lib/validate/*
  known-words.ts       列出直到某課可以用的詞
  collect-review.ts    匯總 needsReview → docs/REVIEW.md
  sw-plugin.ts         build 時產生離線用 service worker
src/lib/               純函數，不碰 DOM、React、IndexedDB
src/data/              content.ts（讀 content/）、db.ts（Dexie）、store.ts（寫入進度）
src/features/          today / course / lesson / exercises / review / search / progress / audio
src/ui/                共用小元件和樣式
```

課號：`L0-01-2`、`L1-03-1`（級-單元-課）。練習 id：`<課號>-x3`；記者任務：`<課號>-j1`。

## 資料流

```
content/**/*.json ──import.meta.glob──> data/content.ts ──> 課程、詞庫、焦點
                                                 │
今日：到期卡（review）→ 下一課（lesson）           │
  作答 → lib/grade → data/store.recordAnswer ──> Dexie: attempts
                         └ 答錯 ─────────────────> Dexie: cards（練習卡）
  完成一課 ─────────────> Dexie: lessons + cards（每個新詞一張詞卡）
  複習 → lib/srs（ts-fsrs）→ Dexie: cards
進度 = attempts + cards + lessons；備份 = 四張表整份匯出，匯入先驗證後整份取代
```

Dexie 表：`cards`、`lessons`、`attempts`、`meta`。

## schema（`src/lib/types.ts`）

以規格第 5 節為本，只加不改意思：

| 加了什麼 | 原因 |
|---|---|
| `Lesson.contrasts: [string, string][]` | 判分要知道「本課對立音」；`["h",""]` 表示漏讀／多加 h |
| `Lesson.forms` | 本課語法帶出的變化形（sebuah、-nya、月份），之後才可在例句出現 |
| `Lesson.grammar.focus`、`Exercise.focus` | 統計最弱的音或語法點 |
| `audioFile?`（詞、句子） | 日後換真人錄音 |
| `JournalistTask.exercises` | 沿用 6 種題型，不另開第 7 種 |

6 種題型：`minimalPair`、`dictation`、`order`、`fill`、`translate`、`speak`，用 `type` 區分。

句子的 ê/é 標音不逐句手寫：由詞庫的 `pron` 逐詞推出（`lib/lexicon.ts`），所以同一個詞在全 App 標音必定一致。

## 判分

正確化（小寫、去標點、連字號當空格）→ 完全相同＝對 → 剛好等於把答案某處的對立音換成對方＝錯 →
打成了另一個教過的詞（kami/kamu）＝錯 → 相差一個字母＝「差少少」（算過關，FSRS 記 Hard）→ 其餘＝錯。

## 複習

- `ts-fsrs`，關閉短期步驟（一日一次的用法不需要分鐘級重覆）；當日答錯的卡在同一節內重問，直到答對。
- 一日的分界是本地時間凌晨 4 點；新卡次日到期。
- 詞卡單數次「印→粵」、雙數次「粵→印」，自評；練習卡重做原題，自動評分。

## 依賴

除規格列明的之外，只多了 `fake-indexeddb`（dev only）：備份匯入要在真的 Dexie 上測試「匯出再匯入後一致」。
離線不用 `vite-plugin-pwa`，自寫約 60 行外掛，少一個依賴。

## 第二階段：L2 A2 詞綴系統

v1 上線後接着開發：10 單元 30 課 240 詞，次序是 me- → 被動 → 名詞詞綴 → ke-an → -kan／-i → 連接句子 → 比較與數據 → 引述 → 城市與災害 → 新聞總複習。只加內容，不改程式。
流程和 v1 階段 D 相同：1 個單元試寫、審校、補指引，再寫其餘。

## 第三階段：L3 B1 新聞閱讀

10 單元 30 課 240 詞，按新聞版面編排：報道結構 → 正式連接 → 政治 → 經濟 → 社會 → 法治 → 災害環境 → 健康科學 → 國際文化 → 完整報道。每課一篇 6–8 句虛構報道。
程式改動：新聞可全部播放、一次過顯示翻譯；驗證器按級別檢查新聞長度。

L3 之前另加 L2-11「報章高頻詞」（3 課 24 詞）：審校發現 tersebut、beberapa、melakukan、lain、saat 等必需詞一直未教。

## 第四階段：L4 B2 採訪與寫稿

10 單元 30 課 240 詞。每單元同一單虛構新聞：模擬採訪 → 讀報道 → 寫稿。
新增兩種記者任務（不是新題型，不評分）：`interview`（自己開口問 → 看示範 → 聽回答 → 看文字）和 `write`（按筆記寫稿 → 對照範文和檢查清單）。
規格不容許執行時呼叫 AI 或設後端，所以自由寫作不判分。草稿存在 `meta` 表（`draft:<課號>`），會包括在備份內。

## 第五階段：聽寫優化和專題

- 語速：量度 260 段原聲，每秒 5.0 至 9.2 個音節，初級短句反而最快，用固定倍數不可能每題都合適。改為定好每秒音節數（慢 4、中 5、更慢 3），逐題換算，最慢 0.5 倍。
- 逐段：用 DTW 對上 espeak-ng 的參照讀音，找出每個詞的時間，在安靜的位置切開，加 0.6 秒停頓。四把參照聲音的結果相差中位數 0.03 秒。沒有重新合成，聲音和原來一樣。
- 自選練習的記錄是 `meta` 表的一行 JSON，資料庫版本不變，所以可以隨時退回舊版。
- 專題（`level.extra`）：自成一級，不排進每日課程，各單元用 `after` 限定詞彙。判分用的 `knownWords` 不包括專題的詞，正課判分不變。

## 第六階段：背單詞

- 起因：學習者覺得單詞難背，想要純背單詞的練習，尤其是常錯的詞；而且印尼語的詞很相似。
- 相似詞不用人手列，由 `lib/drill.ts` 從詞庫算出：四個字母或以上，只差一個字母或兩個字母對調，而意思不同。加新課會自動包括。沒有新增印尼語內容，所以不用另外核對。
- 每輪 10 個詞，答錯隔 3 張再問，再答對 2 次才離開。記錄只計每輪第一次作答。
- 記錄是 `meta` 表的 `words.stats`，會跟備份匯出，資料庫版本不變。練習不改動 FSRS 排程；每日複習的詞卡結果會同時記入，所以複習時忘記的詞也會出現在「常錯」。

## 第七階段：介面簡化

- 原則：一個畫面只做一件事。學習畫面只有詞（或題目）和一個主要動作，設定收在頂部一行（`ui/Setup.tsx`）。
- 「今日」以靛藍色塊和 kawung 蠟染花紋作唯一裝飾，花紋是 CSS 內的 SVG，不增加檔案，離線可用。
- 淺底改為純白，用淺灰色塊分組，減少框線。顏色仍取自 nila 和 soga。

## 第八階段：全部詞句內置音檔

- 起因：用戶的 iPhone 開了靜音模式，聽寫（`<audio>`）有聲，其他發音（Web Speech）沒有聲。網頁改不到系統朗讀跟不跟靜音掣，所以全部改用音檔，裝置語音只作後備。
- 檔名是文字的雜湊，不用對照表，程式不會因為幾千個網址變大。
- 詞句音檔不預先下載，播到才存入獨立快取，App 更新時保留。
