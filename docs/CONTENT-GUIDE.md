# 內容寫作指引

格式範本：`content/L1/L1-01-1.json`、`L1-01-2.json`、`L1-01-3.json`（最後一課有記者任務）。
欄位定義：`src/lib/types.ts`。內容要求：`SPEC.md` 第 2、4、6 節。

## 每課步驟

1. `content/syllabus.json` 找到該課：`words`、`forms`、`contrasts`、`grammar`、`focus`、`task` 都是定案，照抄，不可加減或改標音。
2. `content/notes.json` 有該課的教學重點和陷阱，必須講到。
3. `node scripts/known-words.ts <課號>` 列出可用的詞。例句、對話、題目、微新聞**只可用這些詞**和名單內的人名地名。
4. 寫 `content/<級>/<課號>.json`，再跑 `npm run -s validate:content -- <單元號>`，修到零錯誤。

## 數量

- 8 個詞，每詞一個例句（盡量 3 個詞以上，不要只重複該詞）。
- 語法 1 點：`explain` 2–4 段；`examples` 3–4 句，`gloss` 用「／」逐詞對譯（書面中文）。
- 對話 4–6 句，有真實情境，優先採訪、工作、日常生活。
- 練習 11–12 條，次序固定：minimalPair ×2 → dictation ×2 → fill ×2（一條有 `options`，一條打字）→ order ×2 → translate ×2–3 → speak ×1。
- 每個新詞要在對話或練習最少出現一次。
- 記者任務：`ask` 是 2–3 條 translate（採訪問題）；`read` 是 `lines` 3–5 句微新聞加 2–3 條練習（fill 帶 options、或 translate），問題要讀過新聞才答到，或重用新聞句。

## 語言

- 印尼語：標準語（baku），句子要是印尼人真的會說的。寧可簡單，不要硬砌。口語形式只放 `informal` 和 `accept`。
- 還未教的語法不要偷用：例如 yang 到 L1-12 才有，me- 動詞到 L1-11 才有，-nya 由 L1-03-3 起。
- 人用 orang，動物用 ekor，物件用 buah；數字用文字寫，不用阿拉伯數字。
- 句首大寫；Anda、Pak、Bu、Bapak、Ibu（稱呼時）、星期、月份大寫。`order.tokens` 除專有名詞外用小寫、不帶標點。
- `yue`（所有翻譯和詞義）：粵語口語，用係、喺、唔、嘅、咗、緊、佢、哋、嗰、呢、邊、咩／乜嘢。不可出現 的、是、這、嗎、們、他、她、沒有、什麼。
- `explain`、`brief`、`yueBridge`、`enBridge`、`trap`、`gloss`、`hint`：繁體中文書面語，直接對學習者說話，可用英文語法術語。引用粵語例子時才寫粵語，並加「」。
- 粵語橋、英文橋只在真正成立時才寫，沒有就省略該欄位。
- `en` 寫簡潔的英文釋義。`root` 只在有詞綴時填。

## 題目

- 答案必須唯一。翻譯題的 `yue` 要寫到只有一種合理譯法；其餘合理譯法全部放進 `accept`（例如 seorang 可加可不加、apakah 可加可不加、疑問詞前後位置、kamu／Anda、同義詞、口語形式）。
- `order` 若有另一個通順次序，放進 `accept`；用詞必須和 tokens 完全相同。
- 選擇題的干擾項要是學過的詞，而且放進句子後明顯不通或明顯不符合 `yue`。
- `minimalPair` 兩個選項由 `content/pairs.json` 照抄（連 pron、yue），而且分別要屬於本課 `contrasts`。
- `focus` 用 `content/focus.json` 的代號：聽辨、聽寫、跟讀通常填音，其餘通常填語法。`focus` 要反映那題真正考的東西。
- 練習量傾向難點：b/p d/t g/k、r/l、n/l、修飾語在後、kita/kami。

## 不確定

沒把握的讀音、用法、文化說明，寫進該課 `needsReview`：`{ "path": "words[2].pron", "reason": "…" }`，`path` 要指到真實欄位。不要裝作確定，也不要為常識濫寫。

## 常見問題（審校後補充）

（單元 2 審校後填寫）
