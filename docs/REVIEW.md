# 待核對清單

給印尼語母語者。以下 8 項是課程中沒有十足把握的地方，分布在 8 課。請逐條剔選，並在「核對結果」寫「正確」或寫出應有的寫法。

*Untuk penutur asli bahasa Indonesia: mohon periksa setiap butir di bawah ini. Tandai kotaknya, lalu tulis "benar" atau tuliskan bentuk yang tepat di "核對結果".*

標音符號：ê ＝ /ə/（besar），é ＝ /e/ 或 /ɛ/（enak）。

核對後，改 `content/<級>/<課號>.json` 相應的位置（標音錯的話，`content/syllabus.json` 也要改），刪走該條 `needsReview`，跑 `npm run check`，再跑 `node scripts/collect-review.ts` 更新本檔。

## L0-01-2　清音和濁音

- [ ] **pagi** — Pagi, Bapak!
  - 初段課文用全寫 Bapak／Ibu 直接稱呼對方（Pagi, Bapak!），因為 Pak／Bu 到第四單元才教。請確認這樣說只是較正式，不會聽來不自然。
  - 位置：`words[0].example.id`
  - 核對結果：

## L0-01-5　字尾 p t k h 和重音

- [ ] 字尾 p、t、k 對你來說很容易，就是入聲：「十」、「八」、「百」的收尾。做好口形就停，不要像英文那樣放一口氣。字尾 k 多數讀成喉塞音，即是在喉嚨把聲音截斷，例如 anak、tidak。 字尾 h 粵語沒有，最容易漏。讀完母音後輕輕呼一口…
  - 重音規則（倒數第二音節；遇 ê 移到最後）是一般教學說法，實際因地區而異，請確認說法是否恰當。
  - 位置：`grammar.explain`
  - 核對結果：

## L1-01-1　你好

- [ ] **siang** — 晏晝（大約十一點到三點）
  - siang 和 sore 的分界時間（約下午三點）各地習慣可能不同，請確認。
  - 位置：`words[1].yue`
  - 核對結果：

## L1-03-3　呢個係邊個㗎？

- [ ] Tidak baik, Maya. Ponsel saya hilang.
  - 回答「Apa kabar?」用 Tidak baik 是否自然（也可能說 Kurang baik，但 kurang 未教），請母語者確認。
  - 位置：`dialogue[1].id`
  - 核對結果：

## L1-04-1　Pak、Bu、Mas、Mbak

- [ ] 印尼人一般用名字互相稱呼，前面加稱呼：Pak Budi、Bu Sari。很多印尼人只有一個名，或者姓氏並不常用。 年紀較長或身分較高的人用 Pak、Bu；年紀和你相近或較年輕的成年人，可用 Mas（男）、Mbak（女）。兩個詞源自爪哇語，在…
  - Mas / Mbak 在非爪哇地區（例如巴厘、蘇門答臘部分地方）的接受程度可能不同，請確認文化說明。
  - 位置：`grammar.explain`
  - 核對結果：

## L1-06-3　星期幾，幾月幾號

- [ ] Rapat besar di Jakarta mulai hari Senin, tanggal tiga Maret.
  - 用「rapat besar」表示大型會議（konferensi 未教），新聞體是否自然請確認。
  - 位置：`journalistTask.lines[0].id`
  - 核對結果：

## L1-10-1　唔知、唔係

- [ ] **tahu** — tau
  - tahu（知道）讀 tau 是常見讀法，但正式場合和部分地區仍讀 ta-hu；請母語者確認 app 應示範哪一個。
  - 位置：`words[0].pron`
  - 核對結果：

## L1-12-3　讀一段新聞

- [ ] **konferensi pers** — konfêrénsi pérs
  - konferensi 第二個 e 標成 ê（konfêrénsi）；請按大印尼語詞典和日常讀法確認是 ê 還是 é。
  - 位置：`words[1].pron`
  - 核對結果：
