# 印尼語學習 App 開發規格

## 1. 目標

開發給粵語使用者的印尼語學習 PWA，單人使用、不設帳號。由零開始，終點是看得懂印尼新聞、能用印尼語做簡單採訪。

本文件的「我」是開發者。介面文字直接對學習者說話，不提及開發者、AI 或本規格。

v1 只做「發音 + A1」。A2 以上只需要架構容納得下，不要提前實作。

## 2. 學習者（所有內容設計以此為準）

- 對象：粵語使用者。介面和解說用繁體中文，例句翻譯和比較用粵語口語。
- 英文：可以直接用英文語法術語和新聞詞彙解釋，不必簡化。
- 印尼語：零基礎。**學習者和開發者都無法發現印尼語錯誤，所以內容準確比內容數量重要。**

### 粵語優勢：直接借用，少講解

| 印尼語 | 粵語對應 |
|---|---|
| 字尾 -p -t -k 不爆破（sup, empat, anak） | 入聲「十、八、百」的收尾；字尾 k 常讀成喉塞音 |
| 字尾 -m -n -ng 要分清 | 心 / 新 / 生 |
| ng- 開頭（ngantuk） | 我 ngo5、牛 ngau4 |
| p t k 不送氣 | 接近粵拼 b d g，不是 p t k |
| tidak / bukan / belum / jangan | 唔 / 唔係 / 未 / 咪 |
| Sudah makan belum? | 食咗飯未？（結構幾乎一樣） |
| sudah / sedang / akan | 咗 / 緊 / 會；動詞不隨時態變化 |
| orang / ekor / buah | 量詞：個（人）/ 隻（動物）/ 個、件（物） |

### 英文優勢：快速擴充詞彙

- -tion → -si（informasi, situasi）；-ty → -tas（kualitas, identitas）
- 新聞詞：jurnalis, wawancara, narasumber, konferensi pers
- 標出假朋友，例如 aktual 指「最新的、當下的」，不是 actual

### 難點：練習量要傾斜到這裡

1. 濁音 b d g 對清音 p t k：bagi/pagi、dua/tua、gali/kali。粵語沒有這組對立。
2. r 對 l（rusa/lusa、marah/malah），以及 n 對 l（nama/lama，粵語懶音會混）。
3. 字母 e 有兩類讀音，拼寫不區分。app 內一律標示：ə 類寫 ê，其餘寫 é；正式拼寫另存，不可混淆。
4. 不要給音節加聲調；字尾 h 要讀出來（rumah, sudah）。
5. 修飾語在後：rumah besar、buku saya、buku ini，和中文、英文都相反。
6. kita（包括對方）對 kami（不包括對方）。
7. 詞綴 me- / ber- / di- / -kan / -i：A1 只要求認得，A2 才系統教。

「粵語橋」「英文橋」只在真正成立時才寫，沒有就留空，不要硬湊。

## 3. v1 功能

1. **今日**：一個按鈕開始，約 15 分鐘，先複習到期卡，再學新內容。
2. **課程**：單元 → 課。每課 6–8 個新詞、1 個語法點、1 段對話、8–12 題。
3. **題型（只做這 6 種）**：最小對立聽辨、聽寫、詞序重組、填空、粵語譯印尼語（打字）、跟讀（錄音後自己對比，不評分）。
4. **複習**：FSRS，用 `ts-fsrs`。答錯的題自動變成複習卡。
5. **查閱**：已學詞彙和語法搜尋，支援印尼語、中文、英文。
6. **進度**：已學、到期、最弱的 3 個音或語法點；可匯出和匯入 JSON 備份。

打字題判分：忽略大小寫和標點；差一個字母時提示「差少少」並顯示位置，但如果錯的正好是本課對立音（如 p/b），就算錯。

**不做**：登入、後端、雲端同步、執行時呼叫 AI API、排行榜、虛擬貨幣、吉祥物、語音評分。

## 4. 課程大綱（v1）

**L0 發音（5 課）**：母音與兩種 e → 清濁對立 → r/l/n → ng、ny、c、j → 字尾 p t k h 與重音

**L1 A1（12 單元，每單元 3 課）**

| # | 主題 | 語法點 |
|---|---|---|
| 1 | 打招呼、自我介紹 | 名詞句不用「係」；apa / siapa |
| 2 | 數字、年齡、電話 | 數詞 + 量詞 |
| 3 | 呢個、嗰個 | ini / itu；修飾語在後；punya |
| 4 | 家人與稱呼 | Pak / Bu / Mas / Mbak；Anda / kamu；kita / kami |
| 5 | 食飯叫嘢 | mau / minta；pakai / tanpa |
| 6 | 時間日期 | jam；sudah / belum |
| 7 | 交通問路 | di / ke / dari |
| 8 | 買嘢講價 | berapa；ribu；lebih / terlalu |
| 9 | 日常作息 | ber- 動詞；sedang / akan |
| 10 | 否定總整理 | tidak / bukan / belum / jangan |
| 11 | 工作與採訪 | 5W1H 疑問詞；認識 me- |
| 12 | 微新聞與總複習 | yang；認識 di- 被動 |

每單元最後一課加一個「記者任務」：用已學的詞問 2–3 條採訪問題，或讀 3–5 句原創微新聞。

後續（只作架構參考）：L2 A2 詞綴系統 → L3 B1 新聞閱讀 → L4 B2 採訪與寫稿。

## 5. 技術

- Vite + React + TypeScript（strict）+ Dexie（IndexedDB）+ ts-fsrs + Vitest；PWA 可離線、可加到主畫面。
- 除此之外，新增依賴前先說明理由。
- 手機優先（390px 寬、單手操作），支援深色模式。視覺安靜、字大、例句是主角。
- 啟動時呼叫 `navigator.storage.persist()`；7 日未備份就提醒匯出。
- **內容和程式分離**：內容放 `content/**/*.json`，加新單元不必改程式。
- 目錄：`src/features/*`（每個功能自成一格）、`src/lib/*`（純函數）、`content/`、`scripts/`、`docs/`。單檔超過 250 行就拆。

### 發音

- 先播內置音檔（第八階段起，見 `docs/PLAN.md`）；播不到才用 Web Speech API 的印尼語 voice。語言碼可能是 `id-ID`、`id_ID` 或 `in-ID`，要統一處理。
- 兩樣都沒有而找不到印尼語 voice 時，顯示 iOS / Android 安裝語音的步驟。**絕不可用其他語言的 voice 代讀。**
- 提供正常和慢速。
- `AudioSource` 做成介面：有 `audioFile` 就播檔案，否則用 TTS，方便日後換真人錄音。

### 內容 schema（可微調，欄位意思不變）

```ts
type Word = {
  id: string            // "makan"
  text: string          // 正式拼寫
  pron?: string         // 只在有 e 或例外讀音時填，如 "bêlum"
  pos: string
  yue: string           // 粵語
  en: string
  informal?: string     // tidak → nggak
  root?: string         // 有詞綴時填詞根
  yueBridge?: string
  enBridge?: string
  trap?: string
  example: { id: string; yue: string }
}

type Lesson = {
  id: string; unit: string; title: string
  words: Word[]
  grammar: { point: string; explain: string; examples: { id: string; yue: string; gloss: string }[] }
  dialogue: { speaker: string; id: string; yue: string }[]
  exercises: Exercise[]        // discriminated union，對應 6 種題型
  journalistTask?: JournalistTask
  needsReview?: { path: string; reason: string }[]
}
```

## 6. 內容品質規則

1. 所有句子原創，不抄教科書或新聞原文。
2. 用標準印尼語（bahasa baku）；口語形式只放 `informal`，並標明。不可混入馬來西亞用法。
3. 例句和對話只用已教過的詞加本課新詞。人名、地名除外。
4. 每條練習只有一個合理答案，否則在 `accept` 列出所有可接受答案。
5. 沒把握的讀音、用法或文化說明，寫進 `needsReview`，不要裝作確定。
6. `npm run validate:content` 用**程式**檢查，不用模型讀：schema、重複 id、未教先用的詞、含 e 而缺 `pron` 的詞、答案不在選項內、每課詞數和題數。

## 7. 工作方式

### 階段（由 A 連續做到 E，中途不等我批准）

達到完成條件就 commit 並直接進入下一階段。

| 階段 | 產出 | 完成條件 |
|---|---|---|
| A 計劃 | `docs/PLAN.md`、`CLAUDE.md` | 目錄、資料流、schema 已定 |
| B 樣板 | 專案骨架、schema、驗證器、L0 第 2 課（清濁對立）和 L1 單元 1，由學習到複習整條流程可用 | `npm run check` 通過；在 390px 寬度實際走完一課（有瀏覽器工具時） |
| C 功能 | 第 3 節其餘功能 | `npm run check` 通過；離線可用；匯出再匯入後進度一致 |
| D 內容 | L0 其餘 4 課和 L1 單元 2–12 | 驗證器零錯誤 |
| E 交付 | `README.md`（本機執行和靜態網站部署步驟）、`docs/CLIENT-GUIDE.md`（給使用者：加到主畫面、安裝印尼語語音、備份，一頁內）、`docs/REVIEW.md`（匯總 `needsReview`，給印尼語母語者逐條核對） | `npm run build` 成功 |

只準備好部署，不要自行部署或發布。

階段 D 做法：

- 以階段 B 的單元 1 作為唯一格式範本。
- 先由主對話定好全部單元的詞彙分配表 `content/syllabus.json`，之後各 agent 才開工，避免重複或未教先用。
- 初稿 agent 用 Sonnet，每個負責 3–4 個連續單元，只讀本規格第 2、4、6 節、範本和分配表，直接寫檔案，只回報檔名和疑點。
- 審校 agent 用主模型，不看初稿的理由，只看成品，專查印尼語是否自然正確、e 的標音、粵語翻譯、答案是否唯一，直接改檔案。
- 先跑單元 2 一個，由審校 agent 檢查；把發現的共通問題寫進範本說明，然後直接跑其餘單元。
- 整個階段 D 最多 4 個初稿 agent 和 2 個審校 agent。每個單元只審校一輪，仍有疑問就寫進 `needsReview`，不要反覆重審。

### 節省 token

- `CLAUDE.md` 不超過 60 行：只寫指令、目錄、慣例，並指向本檔。不要複製本檔內容。
- 每階段結束更新 `docs/PROGRESS.md`（不超過 40 行：完成、未完成、決定、下一步），然後 commit。對話被壓縮或中斷後，先讀它，由未完成的階段繼續，不要重做已完成的部分。
- 先搜尋再讀，只讀相關段落。不要整批讀 `content/`，要統計就寫腳本。
- `npm run check` = 型別檢查 + 測試 + 內容驗證。成功只輸出一行，失敗只輸出頭 30 個錯誤。
- 階段 A、B、C、E 在主對話完成，不開 subagent，也不開 workflow，即使 session 已啟用自動調度。只有階段 D 使用一個 workflow。
- 測試只寫給容易出錯的純邏輯：判分、FSRS 排程、voice 選擇、備份匯入、內容驗證。不寫快照測試。
- 中途不用匯報。全部完成後只回覆：完成了什麼、怎樣試用、未完成或沒把握的地方、你代我做的重要決定。不要貼程式碼。

### 何時停下

- 一般決定自己做，記在 `PROGRESS.md`。規格有歧義時選較簡單的做法。
- 只有要加後端、要付費服務，或必須改動本規格範圍時才停下問我。
- 同一個錯誤修 3 次仍失敗，就記錄下來，先完成其他部分。
