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

## L2（A2 詞綴系統）補充

- 格式和 L1 一樣，檔案放 `content/L2/`；`root` 欄每個有詞綴的詞都要填（字典獨立成條的除外）。
- 每課的重點是「見到長詞，找回詞根」：`explain` 要有清楚的詞根→衍生詞對照，練習至少兩條直接考詞形變化（例如選 memesan／dipesan／pesan，句子要令只有一個形式正確）。
- 由 L2-02-1 起，`di-` 加任何已學的及物詞根都算已教（驗證器分不出不及物的錯，例如 didatang，要自己看）。介詞 di 必須分開寫（di rumah），動詞 di- 必須黏住（dibeli）；程式分不出 dirumah 這種錯，要自己看清楚。
- 句子可以比 L1 長（6–12 個詞），對話 5–6 句，多用新聞、採訪、辦公室和日常事務情境。
- 被動句是印尼語的常態：不要為了貼近中文而全部寫成主動句；但 yue 要譯成自然粵語，不要硬譯「被」。
- 微新聞全部虛構，不用真實政治人物、公司或統計數字。
- 翻譯題若主動和被動都合理，兩種都要放進 `accept`，或在 `yue` 用括號指明「用 di- 句式」。
- L1-12 的語法（yang、認得 di-）之後的 L1 限制不再適用；其餘未教的 L2 語法仍然不可偷用。
- 直接命令和 tolong 後用詞根，和正式與否無關：誤「Tolong memotong kue ini.」→ 正「Tolong potong kue ini.」；題目不可用「（正式寫法）」提示，會誤導學習者揀 me- 形。（jangan 後 me- 形和詞根都通，不要拿來做選擇題考點。）
- 打字填空要考會變的詞根，並寫明形式和詞根：誤：考 beli → membeli（照加就得）→ 正「（用 mem- 形式，詞根 pakai）」考 memakai。翻譯題要考指定詞也用同一種提示：「搵到份新工。（用 men- 形式，詞根 dapat）」。
- accept 不可漏譯或改意思：「嗰個計劃」誤收 rencana（沒有 itu）→ 正 rencana itu／rencananya；「嗰架車」誤收 mobilnya（多解「佢架車」）→ 正 mobil itu。考 yang 的題不可收 Siapa membayar?
- 人稱被動中，人稱和詞根之間不可插字，accept 也一樣：誤「Apa yang Anda mau pesan?」→ 正「Apa yang mau Anda pesan?」；誤「buku yang saya membaca」→ 正「buku yang saya baca」。
- di- 只加及物詞根，不可加在不及物或 ber- 動詞：誤 didatang、ditidur、dijadi、dibekerja → 正 dibeli、dikirim、dicek。做的人是第三人稱時 dibaca oleh dia／olehnya 也對，只有我／你類要避免 dibaca oleh saya。
- explain 的規則不要說成沒有例外，寫「通常」：p、t、k、s 通常消失，但 proses → memproses，而 memperbaiki 的 p 屬前綴 per-，不是詞根 baik 的字母。
- yue 要譯出 -nya、itu、人稱和數量：「menyimpan uangnya」誤「將啲錢收好」→ 正「將佢啲錢收好」；「foto itu」誤「張相」→ 正「嗰張相」；teman kantor 是「同事」，不是「公司啲朋友」。
- 代替「全部」的名詞用 semuanya：誤「Saya akan mengirim semua sekarang.」→ 正「Saya akan mengirim semuanya sekarang.」；後面有名詞才用 semua（semua temannya）。
- 新詞不可硬塞進對話，答話要接得上問題：問「Kamu bisa membawa semua itu sendiri?」誤「Tidak mudah.」→ 正「Bisa, tetapi tidak mudah.」；寧可把新詞放進練習，也不要寫「Apakah dia mau menerima wawancara?」這種直譯。
- 題目不要照抄同課的例句（只換人名也算）；微新聞的干擾項要是合情理但和新聞不符的：誤 memasaknya（煮個袋）→ 正 mengirimnya（寄走個袋）。

## L3（B1 新聞閱讀）補充

- 檔案放 `content/L3/`。**每課都有 `journalistTask`（kind `read`）**，這是該課主角：`lines` 6–8 句，連起來是一篇有標題感、有開頭結尾的完整報道（導語 → 細節 → 引述 → 背景或後續），每句 8–18 個詞，至少一句引述、一句被動句。
- 讀後題 3–4 條（`journalistTask.exercises`）：考內容理解、人物關係、原因、數字或「誰說的」，不可不讀文章就答到；選項全部要在文意上合情理。fill 帶 `options` 為主，可有一條 translate 考文中的關鍵句。
- 為保持一課約 15 分鐘，主練習只要 8–9 條：minimalPair ×1 → dictation ×1–2 → fill ×2（一條考本課語法、一條考詞形）→ order ×1–2 → translate ×2 → speak ×1。
- 例句和對話用書面或專業口語（編輯部、採訪、記者會）；對話 5–6 句。
- 新聞語言要像真的報道，但全部虛構：不用真實政治人物、公司、案件、統計或仍在發生的事件；可用真實城市名，`brief` 註明是虛構報道。涉及罪案、宗教、示威、災難時，用字中立克制，未定罪用 diduga。
- 重用 L2 的詞綴和句式；見到長詞，`trap` 或 `explain` 指出詞根。
- 由這級起 `yue` 仍是自然粵語口語，但要準確對應新聞語氣（據稱、透露、證實不可混用）。
- `trap`、`explain`、`brief` 仍然用書面語，只有 `yue` 用粵語口語：誤「telah 只用喺書面，唔好單獨用嚟答問題」→ 正「telah 主要用於書面，不可單獨用來回答問題」。
- 導語已有確實時間就不加 telah：誤「Gempa telah menimpa wilayah itu, Senin dini hari.」→ 正「Gempa terjadi di wilayah itu, Senin dini hari.」；telah 留給「截至某時已經…」：Hingga Senin siang, sekitar lima puluh warga telah mengungsi.
- 寫完報道要逐句核對時間線：誤：山泥在 Senin dini hari 傾瀉，卻寫「之前」落雨落到 Senin pagi → 正「Hujan turun sejak Minggu sore hingga peristiwa itu terjadi.」
- 預告、估計和評價要有消息來源：誤「Jalan itu akan dibersihkan hari Selasa.」→ 正「Menurut pemerintah setempat, jalan itu akan dibersihkan hari Selasa.」
- 練習不可照抄同課任何例句（包括詞的例句和語法例句）：誤：例句和翻譯題都是「Dia salah satu saksi.」→ 正：翻譯題改考「Menteri mengunjungi salah satu sekolah.」；讀後題的翻譯句也不可洩露其他題的答案。
- 讀後題的干擾項優先用文中出現過的時間、地點和人物：誤：居民疏散去邊度配 sekolah／kantor／pasar（後兩個文中沒有）→ 正：幾時開始落雨配 Minggu sore／Senin dini hari／Senin siang。
- 搭配要自然、關係要清楚：誤 bertemu seorang dokter → 正 bertemu dengan seorang dokter；誤 memakai jalan yang lebih jauh → 正 lewat jalan yang lebih jauh；誤 harga terlalu mahal → 正 harga terlalu tinggi／barang terlalu mahal；誤「anggota lembaga yang bernama Sungai Bersih」（不知誰叫這名）→ 正「anggota lembaga bernama Sungai Bersih」。
- 口語對話介紹職銜用同位語，不用 yaitu：誤「Pak Hasan, yaitu kepala Dinas…」→ 正「Pak Hasan, Kepala Dinas…」；機構全名和它前面的職銜大寫，泛指才小寫（kepala sekolah）。
- `yue` 不可加減資訊：para warga 誤「嗰啲居民」→ 正「啲居民」；sebanyak dua ratus warga 誤「多達二百個居民」→ 正「共有二百個居民」（sebanyak 中性，hingga 才是「多達」）；gempa 不可譯「吹襲」（只用於風暴）。
- 更正 notes.json：pun 解「也／連」時分開寫，但 meskipun、maupun、walaupun 等固定詞連寫；rumahnya besar-besar 是「啲屋間間都好大」，不是「多而各異」；didakwa 是 di-＋dakwa，不是 -i 被動（dijatuhi 才是）；demi 後面多數是名詞，也可接動詞。

## L4（B2 採訪與寫稿）補充

- 檔案放 `content/L4/`。一個單元三課講**同一單虛構新聞**（人物、地點、數字三課一致），`content/notes.json` 有題材提示：第 1 課模擬採訪 → 第 2 課讀同一題材的報道 → 第 3 課自己寫稿。同一資訊在三課不可矛盾；第 3 課範文不可照抄第 2 課的報道。
- 主練習 8–9 條，次序和分配同 L3。例句、對話用採訪和編輯部情境，句子 8–18 個詞。
- `kind: "interview"`：`turns` 4–6 個來回。`cue` 用繁體中文書面語說明要問甚麼（不可直接給字面翻譯，要寫目的，例如「請他解釋收入下跌的原因，語氣要客氣」）；`ask` 是示範問法；`reply` 是受訪者自然的回答（1–2 句，要有新資訊，下一條問題承接上一個回答）。
- `kind: "read"`：同 L3，`lines` 6–8 句。
- `kind: "write"`：`brief` 說明要寫甚麼、給誰看、約多少句；`notes` 5–8 點採訪筆記（繁體中文書面語，像記者速記，次序可以打亂，至少一點是不應寫入的未證實資料或次要資料）；`model` 6–8 句範文；`checklist` 4–6 項，問句形式，對應本課語法和新聞要點（例如「導語有沒有先寫最重要的後果？」「未證實的資料有沒有註明來源或刪去？」）。範文每個事實都要在 notes 找到，notes 不可和範文矛盾。
- 三種任務都要有 `exercises` 2–3 條：interview 考聽到／讀到的回答內容或關鍵問法；write 考改寫（主動改被動、口語改書面）或選較好的導語，答案要唯一。
- 敏感題材（災難、死者家屬、罪案）要示範有操守的做法，語氣克制，不煽情。
- 全部虛構，`brief` 註明；不用真實政治人物、公司、案件或統計。
- 對話和任務不可互相矛盾，已知的事不要再問：誤：第 1 課已說明採訪減塑計劃，第 2 課校長仍問「Apa topik wawancara kita?」→ 正「Jadi, topik hari ini program sampah plastik?」（覆核已知的題目）。
- `reply` 的最後一句要引出下一條 `cue`，各句要連得起；問法不要突兀：誤「Apakah Ibu bisa?」→ 正「Apakah waktunya cukup?」；`cue` 要求做的事（道歉、確認、道謝），`ask` 必須真的有做。
- `accept` 不可靠列出幾十個組合：超過約 15 項，就改短句子或在 `yue` 限定用詞：誤：「用電郵寄問題過嚟」收 100 項 → 正：改考「如果我影相，你介唔介意？（用 keberatan）」；不自然的講法一律不收（誤 tetap menjadi anonim）。
- 報道中的預告和數字，該句要寫明出處，`read` 至少一句被動、一句引述，並有第二個消息來源：誤「Sekolah akan menilai hasil program itu pada bulan Maret.」→ 正「Menurut Wati, sekolah akan menilai hasil program itu pada bulan Maret.」
- 任務後的題目，不看任務就不應答到；選項用文中資料或同類的合理數字：誤 dua puluh kilo／enam ratus kilo（600 是學生人數）→ 正 dua puluh／tiga puluh／lima puluh kilogram；考關鍵問法時，選項寫三條完整而文法都對的問題。
- write 的改寫題要給出原句，選擇題的錯項要文法正確而只是語氣或寫法不當：誤「改成被動：訪問可以…」（沒有原句）、錯項 Silakan tunggu saya sebelum hari Jumat（不通）→ 正「將「Kami dapat mengadakan wawancara di kantor Ibu.」改成被動」、錯項 Ibu harus menjawab saya。
- -kan／-i 動詞的被動和人稱被動保留詞尾：誤 Ibu Wati kami wawancara、masalah itu harus diatas → 正 Ibu Wati kami wawancarai、masalah itu harus diatasi；所需詞根多已放在該課 `forms`，先查 `known-words.ts`。
- 驗證器把多字詞拆開計，所以會漏報：kampung halaman 令 halaman、sepeda motor 令 sepeda 都當成已教；用到這些單字而學習者未學過那個意思，就換用其他詞，並在 `sharedFileIssues` 報告。
- 報道和正式文書用正式單位和用詞：誤 kilo、email、silahkan、berduka cita → 正 kilogram、surel、silakan、berdukacita；yue 不可把例句的詞性譯錯，例句的詞性也要和 `pos` 一致（誤：名詞 hormat 配 Siswa harus hormat kepada guru）。
- `trap`、`explain` 說介詞或用法時留有餘地：誤「merasa 後面不可接句子」「khawatir 只可配 tentang」→ 正「多直接接形容詞」「常配 akan、terhadap」；字典容許多於一個介詞時，不可拿介詞做選擇題的唯一答案。

## 常見問題（審校後補充）

- 介紹存在的東西用 Ada，不要用 Itu sebuah…／Itu seekor…：誤「Itu sebuah kursi.」→ 正「Ada sebuah kursi.」；說「那是…」就不加量詞：「Itu anjing saya.」
- 「你有幾多…」不可只寫 Ada berapa…（聽的人不知問誰）：誤「Ada berapa ekor anjing, Ibu?」→ 正「Anjing Ibu ada berapa ekor?」
- 名詞句的 ini／itu 放句首；放在名詞後就是「這個…」，不是句子。誤：把「Nomor telepon saya ini」放進「呢個係我嘅電話號碼」的 accept。
- 有數詞就不可重疊名詞：誤「Empat anak-anak」→ 正「Empat anak」「Empat orang anak」。accept 每一項都要是對的印尼語。
- 「名詞＋形容詞」做「好…」類描述時，要是慣用搭配（orang baik、anak baik）；其他改用主謂句：誤「Itu guru baik.」→ 正「Bapak Budi baik.」
- 位置和方向詞不要懸空，未教 di 就用名詞句：誤「Kiri rumah lama, kanan rumah baru.」→ 正「Ini kiri, itu kanan.」。Kiri, Pak! 在小巴上解「有落」，不要譯「左邊呀」。
- order 要試「主題 + ada + 數量」和倒裝：「Ada lima orang guru.」的 accept 要有「Guru ada lima orang」；「Nama saya Maya.」要有「Maya nama saya」。
- 問句的 accept 要齊：疑問詞前／後、Anda／kamu／-mu、Bapak／Ibu、umur／usia、telepon／HP、apakah／apa。例：「Umur Anda berapa?」還要「Berapa umurmu?」「Usia Ibu berapa?」
- 陳述句的 accept 要齊：saya／aku、seorang 可有可無、adalah 可有可無，以及三者的組合。例：「Saya guru.」還要「Aku adalah seorang guru」。
- 選擇題至少一個干擾項要考本課陷阱，不要放詞性完全不合的詞：誤「Nomor telepon Anda ___?」配 berapa／siapa／dari → 正配 berapa／siapa／apa。
- 對話每一句都要有原因，不可為了用上新詞突然轉題：誤：談完車忽然問有幾多張櫈 → 正：先說「Ada empat orang.」再問「Ada berapa buah kursi?」
- yue 逐詞核對數量和稱呼：anak saya（一個）誤「我個仔女」→ 正「我個細路」；「Terima kasih, Ibu.」要譯出「女士」；同一句（masih muda）在全課只用同一譯法（仲好後生）。
- `focus` 看題目考甚麼，不是看單元主題：重組 rumah besar 填 adj-after，譯「嗰本係書」填 noun-sentence，不可填 r-l 或 vowel。
- `explain`、`trap` 不要說過頭：誤「名詞不用加任何東西表示複數」（有 anak-anak）→ 正「前面有數字時不用改成複數」。同理 aktual 在字典也有「真實存在」一義，只可說「新聞中多指最新的」。
- 字典已有定論的（kantuk → mengantuk、unit 數汽車）不要寫 needsReview；e 的標音只抄 syllabus.json 和 pairs.json，不可自己估。

- 「昨日」一律寫「尋日」、「昨晚」寫「尋晚」；被動的「被」寫「畀」。
- memberikan、meminjamkan、menunjukkan 先說東西，收的人用 kepada；只有 membelikan、membuatkan、mencarikan 等代做動詞用「人＋物」。
