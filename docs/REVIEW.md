# 待核對清單

給印尼語母語者。以下 22 項是課程中沒有十足把握的地方，分布在 16 課。請逐條剔選，並在「核對結果」寫「正確」或寫出應有的寫法。

*For native speakers of Indonesian: please check each item, tick it, and write “OK” or the correct form after 核對結果.*

*Untuk penutur asli bahasa Indonesia: mohon periksa setiap butir di bawah ini. Tandai kotaknya, lalu tulis "benar" atau tuliskan bentuk yang tepat di "核對結果".*

標音符號：ê ＝ /ə/（besar），é ＝ /e/ 或 /ɛ/（enak）。

核對後，改 `content/<級>/<課號>.json` 相應的位置（標音錯的話，`content/syllabus.json` 也要改），刪走該條 `needsReview`，跑 `npm run check`，再跑 `node scripts/collect-review.ts` 更新本檔。

## L0-01-2　清音和濁音

- [ ] **pagi** — Pagi, Bapak!
  - 初段課文用全寫 Bapak／Ibu 直接稱呼對方（Pagi, Bapak!），因為 Pak／Bu 到第四單元才教。請確認這樣說只是較正式，不會聽來不自然。 ／ Early lessons address people with the full forms Bapak/Ibu (“Pagi, Bapak!”) because Pak/Bu is only taught in unit 4. Is this merely more formal, or does it sound odd?
  - 位置：`words[0].example.id`
  - 核對結果：

## L0-01-5　字尾 p t k h 和重音

- [ ] 字尾 p、t、k 對你來說很容易，就是入聲：「十」、「八」、「百」的收尾。做好口形就停，不要像英文那樣放一口氣。字尾 k 多數讀成喉塞音，即是在喉嚨把聲音截斷，例如 anak、tidak。 字尾 h 粵語沒有，最容易漏。讀完母音後輕輕呼一口…
  - 重音規則（倒數第二音節；遇 ê 移到最後）是一般教學說法，實際因地區而異，請確認說法是否恰當。 ／ Stress rule as taught: light stress on the second-last syllable, moving to the last one when that vowel is ê (be-SAR). Is this a fair description for beginners?
  - 位置：`grammar.explain`
  - 核對結果：

## L1-01-1　你好

- [ ] **siang** — 晏晝（大約十一點到三點）
  - siang 和 sore 的分界時間（約下午三點）各地習慣可能不同，請確認。 ／ We say siang is roughly 11:00–15:00 and sore 15:00–sunset. Is 15:00 a reasonable boundary?
  - 位置：`words[1].yue`
  - 核對結果：

## L1-03-3　呢個係邊個㗎？

- [ ] Tidak baik, Maya. Ponsel saya hilang.
  - 回答「Apa kabar?」用 Tidak baik 是否自然（也可能說 Kurang baik，但 kurang 未教），請母語者確認。 ／ Is “Tidak baik” natural as an answer to “Apa kabar?”, or would you only say “Kurang baik”?
  - 位置：`dialogue[1].id`
  - 核對結果：

## L1-04-1　Pak、Bu、Mas、Mbak

- [ ] 印尼人一般用名字互相稱呼，前面加稱呼：Pak Budi、Bu Sari。很多印尼人只有一個名，或者姓氏並不常用。 年紀較長或身分較高的人用 Pak、Bu；年紀和你相近或較年輕的成年人，可用 Mas（男）、Mbak（女）。兩個詞源自爪哇語，在…
  - Mas / Mbak 在非爪哇地區（例如巴厘、蘇門答臘部分地方）的接受程度可能不同，請確認文化說明。 ／ We say Mas/Mbak come from Javanese but are used in cities across Indonesia. Is that fair for Bali, Sumatra, etc.?
  - 位置：`grammar.explain`
  - 核對結果：

## L1-06-3　星期幾，幾月幾號

- [ ] Rapat besar di Jakarta mulai hari Senin, tanggal tiga Maret.
  - 用「rapat besar」表示大型會議（konferensi 未教），新聞體是否自然請確認。 ／ Is “rapat besar” acceptable in news style for a large meeting? (“konferensi” has not been taught yet.)
  - 位置：`journalistTask.lines[0].id`
  - 核對結果：

## L1-10-1　唔知、唔係

- [ ] **tahu** — tau
  - tahu（知道）的 tau 和 ta-hu 兩個讀法字典都有列出；請母語者確認 App 應示範哪一個。裝置語音很可能會讀 ta-hu。 ／ For tahu = “to know”, dictionaries list both ta-hu and tau. Which one should learners copy?
  - 位置：`words[0].pron`
  - 核對結果：

## L4-03-3　將數據寫入稿

- [ ] Tiga kelompok itu mendapat masing-masing dua juta rupiah.
  - masing-masing 放在數字前（mendapat masing-masing dua juta rupiah）和放在動詞前（masing-masing mendapat）是否同樣自然？ ／ Is "mendapat masing-masing dua juta rupiah" as natural as "masing-masing mendapat dua juta rupiah" in news writing?
  - 位置：`grammar.examples[1].id`
  - 核對結果：

## X-01-3　睇落似英文，其實唔係

- [ ] **gang** — 不是黑幫；黑幫通常說 geng。
  - 「黑幫」寫 geng 是否最常見的說法？ ／ Is “geng” the usual word for a criminal gang?
  - 位置：`words[3].trap`
  - 核對結果：
- [ ] Map ini bukan peta.
  - Map ini bukan peta. 是為了對比兩個詞而寫，請確認聽來不奇怪。 ／ Written to contrast map/peta; does it sound acceptable?
  - 位置：`grammar.examples[0].id`
  - 核對結果：

## X-02-1　麵、包、春卷

- [ ] **bakpao** — 甜餡的包也叫 bakpao。
  - 甜餡的包（例如豆沙）是否同樣叫 bakpao？ ／ Are sweet-filled buns also called bakpao?
  - 位置：`words[3].trap`
  - 核對結果：

## X-02-2　過年同飲茶

- [ ] Minta satu ___ teh lagi.
  - Minta satu teko teh lagi. 是否自然，還是 Minta teh satu teko lagi 較好？ ／ Is “Minta satu teko teh lagi” natural?
  - 位置：`exercises[1].sentence`
  - 核對結果：
- [ ] Selamat tahun baru Imlek untuk Bapak dan keluarga.
  - Selamat … untuk Bapak dan keluarga 是否自然的祝賀說法？ ／ Is this a natural way to greet someone and their family?
  - 位置：`exercises[8].text`
  - 核對結果：

## X-03-1　書面變口語

- [ ] **gue** — 只適合熟朋友。對長輩、受訪者和不熟的人用 saya。
  - gue／lo 的使用範圍（雅加達一帶、只限熟朋友）說得是否恰當？ ／ Is this a fair description of when gue/lo is acceptable?
  - 位置：`words[6].trap`
  - 核對結果：
- [ ] **lo** — lo
  - lo 還是 lu 較常見？ ／ Which spelling is more usual in messages, lo or lu?
  - 位置：`words[7].text`
  - 核對結果：

## X-03-2　啦、喎、㗎、係咪

- [ ] 粵語靠句尾助詞表達語氣，印尼口語也一樣。意思要看語調和情境，以下只是最接近的粵語，不是逐字對應： dong：啦（催促、請求，或者「梗係啦」） kan：係咪、咪係 lho：㗎、喎（提你知） deh：啦（讓步、下決定） sih：問句裏像「究竟」…
  - 每個語氣詞的意思只用最接近的粵語解釋，請確認有沒有誤導。 ／ Each particle is explained by its closest Cantonese equivalent; are any of the glosses or examples misleading?
  - 位置：`grammar.explain`
  - 核對結果：
- [ ] Jangan lupa dong.
  - Jangan lupa dong. 作為普通提醒是否自然，還是 Jangan lupa ya 較好？ ／ Natural as a plain reminder, or better “Jangan lupa ya”?
  - 位置：`grammar.examples[0].id`
  - 核對結果：

## X-03-3　覆訊息、約人

- [ ] 訊息裏的動詞常常縮短：membalas → balas（省去整個前綴）、mengobrol → ngobrol（只省去 me-）。bertemu 就多數寫 ketemu。 常見縮寫看得懂就可以：yg ＝ yang、dgn ＝ dengan、…
  - 訊息縮寫（yg、dgn、bgt、blm、sdh、otw）是否仍然常用？ ／ Are these chat abbreviations still in common use?
  - 位置：`grammar.explain`
  - 核對結果：
- [ ] 唔使急呀。（用 santai）
  - Santai aja 用來回應「我會遲到」是否自然？ ／ Is “Santai aja” natural in reply to someone who will be late?
  - 位置：`exercises[7].yue`
  - 核對結果：
- [ ] Oke. Saya telat sepuluh menit, boleh?
  - Saya telat sepuluh menit, boleh? 是否自然，還是多數說 nggak apa-apa? ／ Natural, or would people say “nggak apa-apa?”
  - 位置：`dialogue[3].id`
  - 核對結果：

## X-04-1　由邊度嚟，住喺邊

- [ ] **Kanton** — 廣東（話）
  - 「廣東話」說 bahasa Kanton 是否最自然？ ／ Is “bahasa Kanton” the usual name for Cantonese?
  - 位置：`words[7].yue`
  - 核對結果：

## X-04-2　視像訪問甩線

- [ ] **ulang** — Tolong ulang pertanyaannya.
  - Tolong ulang pertanyaannya. 是否自然，還是應寫 Tolong ulangi／Tolong diulang？ ／ Is “Tolong ulang pertanyaannya” natural, or should it be “Tolong ulangi” / “Tolong diulang”?
  - 位置：`words[7].example.id`
  - 核對結果：

## 專題課：請逐句核對

專題 12 課在 2027 年 1 月加入，只核對過字典和參考資料，未經母語者看過。*All sentences in the 12 extra lessons are listed below; none has been checked by a native speaker yet.*

### X-01-1　-tion 變 -si

- [ ] **televisi**（電視）Televisi di kamar saya rusak. — 我間房部電視壞咗。
- [ ] **organisasi**（機構、組織）Kantor organisasi itu di Bandung. — 嗰個機構嘅辦公室喺萬隆。
- [ ] **diskusi**（討論）Ada diskusi di kantor siang ini. — 今日晏晝喺公司有個討論。
- [ ] **presentasi**（簡報）Presentasi Anda sangat bagus. — 你個簡報好好。
- [ ] **investigasi**（調查）Ini foto dari investigasi kami. — 呢張係我哋調查嘅相。
- [ ] **koleksi**（收藏）Koleksi buku kakek sangat banyak. — 爺爺啲藏書好多。
- [ ] **komunikasi**（溝通）Komunikasi mereka sangat baik. — 佢哋溝通得好好。
- [ ] **operasi**（手術；行動）Nenek saya sudah operasi. — 我婆婆已經做咗手術。
- [ ] Diskusi kami sangat panjang. — 我哋嘅討論好長。
- [ ] Televisi baru itu besar. — 嗰部新電視好大。
- [ ] Ini presentasi dari organisasi kami. — 呢個係我哋機構嘅簡報。
- [ ] Selamat siang, Pak Andi. Ada diskusi di kantor? — Andi 先生，午安。公司有討論呀？
- [ ] Ya, diskusi dan presentasi. — 係呀，有討論同簡報。
- [ ] Presentasi dari siapa? — 邊個嘅簡報？
- [ ] Dari organisasi Ibu Dewi. Investigasi mereka sangat bagus. — Dewi 女士個機構。佢哋嘅調查好好。
- [ ] Ada fotonya juga? — 有冇相㗎？
- [ ] Ada. Koleksi fotonya sangat banyak. — 有，佢哋收藏咗好多相。
- [ ] Saya tidak punya [televisi]. — 我冇電視。
- [ ] [Komunikasi] Anda dengan mereka sangat baik. — 你同佢哋溝通得好好。（communication）
- [ ] Ayah saya sudah [operasi]. — 我爸爸已經做咗手術。（operation）
- [ ] Presentasi organisasi itu sangat panjang. — 嗰個機構嘅簡報好長。
- [ ] Ada diskusi di kantor pagi ini. — 今朝公司有個討論。
- [ ] Investigasi kami sangat bagus. — 我哋嘅調查好好。
- [ ] Ini koleksi foto saya. — 呢啲係我嘅相片收藏。
- [ ] Apakah presentasi Anda panjang? — 你個簡報長唔長？
- [ ] Komunikasi kami dengan organisasi itu sangat baik. — 我哋同嗰個機構溝通得好好。

### X-01-2　-ty、-ic、-ist 點變

- [ ] **aktivitas**（活動）Ada banyak aktivitas di kantor pagi ini. — 今朝公司有好多活動。
- [ ] **fasilitas**（設施）Fasilitas kantor itu baru. — 嗰間公司啲設施係新嘅。
- [ ] **prioritas**（優先嘅嘢）Prioritas saya keluarga. — 我最優先嘅係屋企人。
- [ ] **kreativitas**（創意）Anak itu punya kreativitas. — 嗰個細路有創意。
- [ ] **musik**（音樂）Musik ini sangat bagus. — 呢首音樂好好聽。
- [ ] **politik**（政治）Dia jurnalis politik. — 佢係政治記者。
- [ ] **publik**（公眾；公開）Ada diskusi publik malam ini. — 今晚有個公開討論。
- [ ] **turis**（遊客）Banyak turis dari Hong Kong di Bali. — 峇里有好多香港遊客。
- [ ] Itu musik dari Jawa. — 嗰啲係爪哇音樂。
- [ ] Turis itu dari Australia. — 嗰個遊客係澳洲嚟嘅。
- [ ] Fasilitas publik di Singapura bagus. — 新加坡嘅公共設施好好。
- [ ] Selamat pagi, Pak. Banyak turis di Bali? — 早晨，先生。峇里多唔多遊客？
- [ ] Ya, sangat banyak. Banyak dari Australia. — 多，好多。好多係澳洲嚟嘅。
- [ ] Fasilitasnya bagus? — 嗰度啲設施好唔好？
- [ ] Bagus, dan musiknya juga bagus. — 好呀，啲音樂都好好。
- [ ] Anda jurnalis politik, Pak? — 先生，你係政治記者呀？
- [ ] Bukan, saya jurnalis musik. — 唔係，我係音樂記者。
- [ ] Saya bukan jurnalis [politik]. — 我唔係政治記者。
- [ ] Apa [prioritas] Anda? — 你最優先嘅係乜嘢？（priority）
- [ ] Banyak [turis] di jalan itu. — 嗰條街好多遊客。（tourist）
- [ ] [Kreativitas] anak-anak sangat bagus. — 啲細路嘅創意好好。（creativity）
- [ ] Kantor itu punya banyak fasilitas. — 嗰間公司有好多設施。
- [ ] Ada banyak aktivitas di rumah. — 屋企有好多活動。
- [ ] Turis itu punya kamera baru. — 嗰個遊客有部新相機。
- [ ] Itu diskusi publik. — 嗰個係公開討論。
- [ ] Prioritas kami anak-anak. — 我哋最優先嘅係啲細路。
- [ ] Aktivitas turis di Bali sangat banyak. — 遊客喺峇里嘅活動好多。

### X-01-3　睇落似英文，其實唔係

- [ ] **map**（文件夾）Fotonya di map biru. — 啲相喺藍色文件夾度。
- [ ] **peta**（地圖）Ini peta Jakarta. — 呢張係雅加達地圖。
- [ ] **rok**（裙）Rok merah itu sangat pendek. — 嗰條紅色裙好短。
- [ ] **gang**（巷）Rumahnya di gang kecil. — 佢屋企喺條細巷度。
- [ ] **ban**（車軚）Mobil itu punya empat ban. — 嗰架車有四條軚。
- [ ] **bon**（單據）Bonnya hilang. — 張單唔見咗。
- [ ] **sopir**（司機）Sopir kami dari Surabaya. — 我哋個司機係泗水嚟嘅。
- [ ] **kos**（出租房）Kamar kos saya kecil. — 我租嗰間房好細。
- [ ] Map ini bukan peta. — 呢個文件夾唔係地圖。
- [ ] Sopir itu punya dua ban baru. — 嗰個司機有兩條新軚。
- [ ] Kos saya di gang itu. — 我租嘅地方喺嗰條巷。
- [ ] Selamat sore, Pak. Anda sopir Ibu Wati? — 午安，先生。你係 Wati 女士嘅司機呀？
- [ ] Ya. Kos Anda di mana, Mbak? — 係呀。小姐，你租嘅地方喺邊？
- [ ] Di gang kecil, Pak. Ini petanya. — 喺條細巷度，先生。呢張係地圖。
- [ ] Maaf, Mbak, ban mobil saya rusak. — 唔好意思，小姐，我架車條軚壞咗。
- [ ] Baik, Pak. Ada nomor telepon sopir Ibu Dewi? — 好嘅，先生。有冇 Dewi 女士個司機嘅電話？
- [ ] Map seorang turis hilang di Yogyakarta. — 一個遊客喺日惹唔見咗個文件夾。
- [ ] Turis itu mahasiswa dari Australia. — 嗰個遊客係澳洲嚟嘅大學生。
- [ ] Di map itu ada peta, foto, dan bon. — 文件夾入面有地圖、相同單據。
- [ ] Map itu ada di mobil Pak Joko, seorang sopir. — 個文件夾喺司機 Joko 先生架車度。
- [ ] Turis itu sangat senang. — 嗰個遊客好開心。
- [ ] Ada [peta] di mobil? — 車入面有冇地圖？
- [ ] Foto itu di [map] hitam. — 嗰張相喺黑色文件夾入面。
- [ ] Ibu punya [rok] putih. — 媽媽有條白色裙。
- [ ] Bon itu di dompet saya. — 嗰張單喺我銀包度。
- [ ] Gang itu sangat kecil. — 嗰條巷好細。
- [ ] Sopir kami masih muda. — 我哋個司機仲好後生。
- [ ] Ban mobil saya baru. — 我架車條軚係新嘅。
- [ ] Kamar kos Anda di mana? — 你租嘅房喺邊？（用 kos）
- [ ] Bon dan peta itu di map biru. — 張單同地圖都喺藍色文件夾入面。
- [ ] Turis itu dari [Australia]. — （按新聞）嗰個遊客由邊度嚟？
- [ ] Map itu ada di [mobil] Pak Joko. — （按新聞）文件夾喺邊度？
- [ ] Di map itu ada peta. — 文件夾入面有地圖。

### X-02-1　麵、包、春卷

- [ ] **mi**（麵）Saya suka mi goreng. — 我鍾意食炒麵。
- [ ] **bakmi**（（華人做法嘅）麵）Bakmi ayam di restoran itu enak. — 嗰間餐廳嘅雞肉麵好好食。
- [ ] **bakso**（肉丸）Minta bakso tanpa mi. — 唔該，肉丸走麵。
- [ ] **bakpao**（包）Bakpao ini masih panas. — 呢個包仲好熱。
- [ ] **lumpia**（春卷）Lumpia Semarang sangat enak. — 三寶壟春卷好好食。
- [ ] **taoge**（芽菜）Ayah tidak suka taoge. — 爸爸唔鍾意食芽菜。
- [ ] **kecap**（豉油）Nasi goreng ini pakai kecap manis. — 呢碟炒飯落咗甜豉油。
- [ ] **kwetiau**（粿條、河粉）Kwetiau goreng satu, Mas. — 哥，唔該一碟炒粿條。
- [ ] Mi goreng ini pakai taoge. — 呢碟炒麵加咗芽菜。
- [ ] Kwetiau goreng itu sangat panas. — 嗰碟炒粿條好熱。
- [ ] Saya mau dua bakpao. — 我想要兩個包。
- [ ] Mas, ada bakmi? — 哥，有冇麵？
- [ ] Ada. Mau bakmi ayam atau bakmi bakso? — 有。想要雞肉麵定肉丸麵？
- [ ] Bakmi bakso, tanpa taoge. — 肉丸麵，走芽菜。
- [ ] Pakai sambal? — 加唔加辣椒醬？
- [ ] Tidak. Minta kecap manis, Mas. — 唔使。哥，唔該畀啲甜豉油。
- [ ] Baik, Mbak. Mau lumpia juga? — 好，小姐。要唔要埋春卷？
- [ ] Kwetiau ini tanpa [taoge]. — 呢碟粿條走芽菜。
- [ ] Minta [kecap] manis untuk ayam goreng. — 唔該畀啲甜豉油，用嚟配炸雞。
- [ ] [Lumpia] Semarang ini masih panas. — 呢條三寶壟春卷仲好熱。
- [ ] Minta dua bakpao dan segelas teh. — 唔該，兩個包同一杯茶。
- [ ] Saya mau pesan kwetiau goreng. — 我想叫炒粿條。
- [ ] Saya tidak suka taoge. — 我唔鍾意食芽菜。
- [ ] Anda mau makan mi goreng atau bakso? — 你想食炒麵定肉丸？
- [ ] Bakso ini sangat pedas. — 呢啲肉丸好辣。
- [ ] Bakmi ayam satu, pakai sambal, tanpa taoge. — 一碗雞肉麵，加辣椒醬，走芽菜。

### X-02-2　過年同飲茶

- [ ] **Imlek**（農曆新年）Selamat tahun baru Imlek! — 農曆新年快樂！
- [ ] **angpao**（利市）Anak-anak suka angpao. — 啲細路鍾意利市。
- [ ] **barongsai**（舞獅）Barongsai itu sangat besar. — 嗰隻舞獅好大。
- [ ] **klenteng**（（華人）廟）Ada klenteng tua di Semarang. — 三寶壟有間舊廟。
- [ ] **cawan**（茶杯）Cawan teh itu kecil. — 嗰隻茶杯好細。
- [ ] **teko**（茶壺）Teko itu masih panas. — 嗰個茶壺仲好熱。
- [ ] **loteng**（閣樓、樓上）Kamar saya di loteng. — 我間房喺閣樓。
- [ ] **becak**（三輪車）Ada banyak becak di Yogyakarta. — 日惹有好多三輪車。
- [ ] Selamat tahun baru, Ibu Lina. — Lina 女士，新年快樂。
- [ ] Angpaonya untuk anak-anak. — 啲利市係畀細路嘅。
- [ ] Klenteng itu sangat tua. — 嗰間廟好舊。
- [ ] Selamat tahun baru Imlek, Lina! — Lina，農曆新年快樂！
- [ ] Terima kasih. Mau minum teh? — 多謝。飲唔飲茶？
- [ ] Mau. Tekonya bagus. Dari mana? — 好呀。個茶壺好靚，邊度嚟㗎？
- [ ] Dari kakek saya. Cawannya juga. — 我爺爺畀嘅，啲茶杯都係。
- [ ] Ada barongsai di klenteng malam ini? — 今晚廟度有冇舞獅？
- [ ] Ada. Anak-anak juga mau minta angpao. — 有。啲細路都想攞利市。
- [ ] Selamat tahun baru [Imlek]! — 農曆新年快樂！
- [ ] Minta satu [teko] teh lagi. — 唔該再嚟一壺茶。
- [ ] Nenek punya dua kamar di [loteng]. — 婆婆喺閣樓有兩間房。
- [ ] Ada banyak orang di klenteng itu. — 嗰間廟有好多人。
- [ ] Becak merah itu punya kakek saya. — 嗰架紅色三輪車係我爺爺嘅。
- [ ] Angpao ini untuk Anda. — 呢封利市係畀你嘅。
- [ ] Cawan itu sangat bagus. — 嗰啲茶杯好靚。
- [ ] Kami suka barongsai. — 我哋鍾意舞獅。
- [ ] Selamat tahun baru Imlek untuk Bapak dan keluarga. — 祝先生同屋企人農曆新年快樂。

### X-02-3　肚餓、飽、打包

- [ ] **lapar**（肚餓）Saya sangat lapar. — 我好肚餓。
- [ ] **kenyang**（飽）Terima kasih, saya sudah kenyang. — 多謝，我飽喇。
- [ ] **bungkus**（打包、外賣）Nasi goreng satu, bungkus, Mas. — 哥，一碟炒飯，打包。
- [ ] **daging**（肉）Saya tidak makan daging. — 我唔食肉。
- [ ] **sapi**（牛）Sup daging sapi ini enak. — 呢個牛肉湯好好食。
- [ ] **babi**（豬）Mi ini pakai babi? — 呢個麵有冇豬肉？
- [ ] **halal**（清真）Restoran itu halal. — 嗰間餐廳係清真嘅。
- [ ] **sayur**（菜）Minta sayur lagi, Bu. — 女士，唔該再要啲菜。
- [ ] Ini daging sapi atau daging babi? — 呢啲係牛肉定豬肉？
- [ ] Nasi ayam dua, bungkus, Bu. — 女士，兩個雞飯，打包。
- [ ] Kami sudah kenyang. — 我哋飽喇。
- [ ] Mas, saya lapar. Ada ayam atau daging sapi? — 哥，我肚餓。有雞定牛肉？
- [ ] Ada sup sapi dan ayam goreng. — 有牛肉湯同炸雞。
- [ ] Halal, Mas? — 哥，係咪清真㗎？
- [ ] Ya, halal. Kami tidak pakai babi. — 係呀，清真。我哋唔用豬肉。
- [ ] Baik. Minta sup sapi satu, pakai sayur. — 好。唔該一碗牛肉湯，加菜。
- [ ] Mau dibungkus, Mbak? — 小姐，要唔要打包？
- [ ] Ada sup tanpa [daging]? — 有冇走肉嘅湯？
- [ ] Saya sudah [kenyang], terima kasih. — 我飽喇，多謝。
- [ ] Mi ayam satu, [bungkus]. — 一個雞麵，打包。
- [ ] Sup ini daging sapi atau daging ayam? — 呢個湯係牛肉定雞肉？
- [ ] Minta nasi goreng pakai sayur, tanpa sambal. — 唔該，炒飯加菜，走辣椒醬。
- [ ] Saya tidak makan babi. — 我唔食豬肉。
- [ ] Apakah Anda lapar? — 你肚唔肚餓？
- [ ] Apakah restoran ini halal? — 呢間餐廳係咪清真㗎？
- [ ] Sup daging sapi satu, tanpa sambal, bungkus. — 一碗牛肉湯，走辣椒醬，打包。
- [ ] Apakah mi ini pakai babi? — 呢個麵有冇用豬肉？
- [ ] Apa nama restoran Anda? — 你間餐廳叫咩名？
- [ ] Anda suka makan apa? — 你鍾意食咩？

### X-03-1　書面變口語

- [ ] **nggak**（唔（口語））Saya nggak tahu. — 我唔知。
- [ ] **udah**（咗、已經（口語））Udah makan belum? — 食咗飯未？
- [ ] **aja**（淨係、就得喇（口語））Minum air aja. — 飲水就得喇。
- [ ] **banget**（好、非常（口語））Kuenya enak banget! — 啲糕餅好好食呀！
- [ ] **gimana**（點、點樣（口語））Gimana kabar keluarga? — 屋企人點呀？
- [ ] **kenapa**（點解）Kenapa dia nggak datang? — 點解佢冇嚟？
- [ ] **gue**（我（好熟先用））Gue mau pulang. — 我想返屋企。
- [ ] **lo**（你（好熟先用））Lo di mana sekarang? — 你而家喺邊？
- [ ] Nggak mahal, murah banget. — 唔貴，好平呀。
- [ ] Kenapa lo belum tidur? — 點解你仲未瞓？
- [ ] Gue udah di stasiun. — 我已經喺車站。
- [ ] Lo di mana? Gue udah di restoran. — 你喺邊？我喺餐廳喇。
- [ ] Maaf, gue masih di bus. — 唔好意思，我仲喺巴士度。
- [ ] Ya udah. Mau pesan apa? — 咁好啦。想叫咩？
- [ ] Nasi goreng aja. — 炒飯就得喇。
- [ ] Minumnya apa? — 飲咩呀？
- [ ] Es teh. Hari ini panas banget! — 凍茶。今日好熱呀！
- [ ] Sambal ini pedas [banget]! — 呢啲辣椒醬好辣呀！
- [ ] Saya [udah] makan, terima kasih. — 我食咗喇，多謝。
- [ ] Gue [nggak] bisa datang besok. — 我聽日嚟唔到。（口語，即係 tidak）
- [ ] Kenapa lo nggak makan? — 點解你唔食嘢？
- [ ] Kita makan di rumah aja. — 我哋喺屋企食就得喇。
- [ ] Gue udah pulang. — 我已經返咗屋企。（用 gue、udah）
- [ ] Mahal banget! — 好貴呀！（用 banget）
- [ ] Gimana rumah baru kamu? — 你間新屋點呀？（用 gimana）
- [ ] Kenapa lo belum tidur? Udah malam banget. — 點解你仲未瞓？好夜喇。

### X-03-2　啦、喎、㗎、係咪

- [ ] **sih**（究竟；係就係（語氣））Siapa sih dia? — 佢究竟係邊個呀？
- [ ] **dong**（啦（催人、求人））Pesan kopi dong. — 叫杯咖啡啦。
- [ ] **kok**（做乜……嘅；真係㗎）Kok belum pulang? — 做乜仲未返屋企嘅？
- [ ] **deh**（啦（讓步、決定））Saya coba deh. — 咁我試吓啦。
- [ ] **nih**（嗱；呢個（口語 ini））Nih, kopinya. — 嗱，你杯咖啡。
- [ ] **tuh**（嗱；嗰個（口語 itu））Tuh, busnya datang. — 嗱，架巴士嚟喇。
- [ ] **lho**（㗎、喎（提你知））Kuenya enak lho. — 啲糕餅好好食㗎。
- [ ] **kan**（係咪；咪係）Anda dari Hong Kong, kan? — 你係香港嚟嘅，係咪？
- [ ] Jangan lupa dong. — 咪唔記得啦。
- [ ] Murah kok. — 平㗎，真係。
- [ ] Besok hari Minggu, kan? — 聽日禮拜日，係咪？
- [ ] Kok belum tidur? — 做乜仲未瞓嘅？
- [ ] Saya masih bekerja nih. — 我仲做緊嘢呀。
- [ ] Tuh, sudah jam dua belas malam, lho. — 你睇，已經夜晚十二點㗎喇。
- [ ] Besok hari Sabtu, kan? — 聽日禮拜六，係咪？
- [ ] Ya, tetapi kita berangkat pagi. — 係，不過我哋朝早出發。
- [ ] Baik, saya tidur deh. — 好，咁我瞓啦。
- [ ] Kita bertemu jam lima, [kan]? — 我哋五點見，係咪？
- [ ] [Kok] mahal? — 做乜咁貴嘅？
- [ ] Tolong buka pintunya [dong]! — 唔該開門啦！
- [ ] Dia mau ke mana sih? — 佢究竟想去邊呀？
- [ ] Hotel ini sangat murah lho. — 呢間酒店好平㗎。
- [ ] Saya pulang deh. — 咁我返屋企啦。（用 deh）
- [ ] Tuh, keretanya datang. — 嗱，架火車嚟喇。（用 tuh）
- [ ] Nih, tehnya. — 嗱，你杯茶。（用 nih）
- [ ] Kok masih di kantor? Sudah malam lho. — 做乜仲喺公司嘅？好夜㗎喇。

### X-03-3　覆訊息、約人

- [ ] **balas**（覆）Dia belum balas. — 佢仲未覆。
- [ ] **telat**（遲到）Maaf, saya telat lima menit. — 唔好意思，我遲到五分鐘。
- [ ] **oke**（OK、好）Oke, besok jam tujuh. — OK，聽日七點。
- [ ] **bentar**（等陣、一陣）Bentar, saya masih di jalan. — 等陣，我仲喺路上。
- [ ] **makasih**（多謝、唔該）Makasih banyak, Mas. — 哥，唔該晒。
- [ ] **ketemu**（見面；搵到）Kita ketemu di mana? — 我哋喺邊度見？
- [ ] **ngobrol**（傾偈）Kami ngobrol di pantai. — 我哋喺海灘傾偈。
- [ ] **santai**（輕鬆、唔使急）Hari Minggu saya santai di rumah. — 禮拜日我喺屋企輕輕鬆鬆。
- [ ] Santai aja, saya juga telat. — 唔使急，我都遲到。
- [ ] Nanti saya balas. — 我遲啲覆你。
- [ ] Oke, ketemu di stasiun jam enam. — OK，六點喺車站見。
- [ ] Mas Andi, besok bisa ketemu? — Andi 哥，聽日可唔可以見面？
- [ ] Bisa. Jam berapa? — 可以。幾點？
- [ ] Jam empat sore, di kampus. — 晏晝四點，喺大學。
- [ ] Oke. Saya telat sepuluh menit, boleh? — OK。我遲十分鐘，得唔得？
- [ ] Santai aja, Mas. Kita ngobrol aja. — 唔使急，哥。我哋傾吓偈啫。
- [ ] Oke, makasih! — OK，唔該！
- [ ] Rudi, besok kita ketemu, kan? — Rudi，聽日我哋見面，係咪？
- [ ] Oke! Jam berapa? — OK！幾點？
- [ ] Jam tujuh malam, di restoran ayam goreng. — 夜晚七點，喺間炸雞餐廳。
- [ ] Saya telat lima belas menit, boleh? — 我遲十五分鐘，得唔得？
- [ ] Santai aja, saya juga sering telat. — 唔使急，我都成日遲到。
- [ ] Makasih. Ketemu besok! — 多謝。聽日見！
- [ ] Maaf, saya [telat] sepuluh menit. — 唔好意思，我遲到十分鐘。
- [ ] Kita [ketemu] di kampus, oke? — 我哋喺大學見，OK？
- [ ] Kenapa belum [balas]? — 點解仲未覆？
- [ ] Bentar, saya masih di toko. — 等陣，我仲喺間舖度。
- [ ] Kemarin malam kami ngobrol lama. — 我哋尋晚傾咗好耐偈。
- [ ] Makasih, ketemu besok! — 唔該，聽日見！（用 makasih、ketemu）
- [ ] Maaf, saya telat balas. — 唔好意思，我遲咗覆。（用 telat）
- [ ] Santai aja. — 唔使急呀。（用 santai）
- [ ] Bentar, nanti saya balas. — 等陣，我遲啲覆你。
- [ ] Mereka ketemu jam [tujuh] malam. — （按訊息）佢哋夜晚幾點見？
- [ ] Mereka ketemu di [restoran]. — （按訊息）佢哋喺邊度見？
- [ ] Rudi telat [lima belas] menit. — （按訊息）Rudi 會遲幾多分鐘？

### X-04-1　由邊度嚟，住喺邊

- [ ] **pindah**（搬）Kami pindah ke Australia bulan April. — 我哋四月搬去澳洲。
- [ ] **media**（傳媒）Dia bekerja di media Australia. — 佢喺澳洲嘅傳媒做嘢。
- [ ] **majalah**（雜誌）Adik saya suka membaca majalah. — 我細佬／細妹鍾意睇雜誌。
- [ ] **sedikit**（少少）Saya mengerti sedikit. — 我明少少。
- [ ] **lancar**（流利、順暢）Bahasa Inggrisnya sangat lancar. — 佢英文好流利。
- [ ] **orang tua**（父母）Orang tua saya tinggal di Hong Kong. — 我父母住喺香港。
- [ ] **Inggris**（英國；英文）Saya menulis artikel bahasa Inggris. — 我寫英文文章。
- [ ] **Kanton**（廣東（話））Bahasa Kanton penting untuk keluarga saya. — 廣東話對我屋企好重要。
- [ ] Saya sudah lima tahun tinggal di Australia. — 我喺澳洲住咗五年喇。
- [ ] Saya bisa bahasa Kanton dan bahasa Inggris. — 我識廣東話同英文。
- [ ] Bahasa Indonesia saya belum lancar. — 我印尼文仲未流利。
- [ ] Anda dari mana, Mbak Maya? — Maya 小姐，你喺邊度嚟㗎？
- [ ] Saya dari Hong Kong, tetapi tinggal di Australia. — 我喺香港嚟嘅，不過住喺澳洲。
- [ ] Orang tua Anda juga pindah ke Australia? — 你父母都搬咗去澳洲呀？
- [ ] Tidak, mereka masih di Hong Kong. — 冇，佢哋仲喺香港。
- [ ] Bahasa Indonesia Anda lancar! — 你印尼文好流利喎！
- [ ] Terima kasih, Bu. Saya masih belajar. — 多謝，女士。我仲學緊。
- [ ] Saya [pindah] ke kota ini bulan Maret. — 我三月搬嚟呢個城市。
- [ ] Kakak saya bekerja untuk sebuah [majalah]. — 我家姐幫一本雜誌做嘢。
- [ ] Bahasa Jawanya sangat [lancar]. — 佢爪哇話講得好流利。
- [ ] Orang tua saya berbicara bahasa Kanton di rumah. — 我父母喺屋企講廣東話。
- [ ] Saya sudah sepuluh tahun tinggal di Hong Kong. — 我喺香港住咗十年喇。
- [ ] Saya bisa sedikit bahasa Indonesia. — 我識少少印尼文。
- [ ] Dia bekerja di media Inggris. — 佢喺英國嘅傳媒做嘢。
- [ ] Orang tua Anda tinggal di mana? — 你父母住喺邊？
- [ ] Saya sudah lama tinggal di luar negeri. — 我喺外國住咗好耐。

### X-04-2　視像訪問甩線

- [ ] **daring**（網上）Rapat besok daring. — 聽日個會係網上開。
- [ ] **tautan**（連結）Tautan ini salah. — 呢條連結錯咗。
- [ ] **layar**（螢幕）Layar ponsel saya rusak. — 我部手機個螢幕壞咗。
- [ ] **koneksi**（連線、網絡）Koneksi di hotel ini tidak bagus. — 呢間酒店嘅網絡唔好。
- [ ] **putus-putus**（斷斷續續）Koneksinya putus-putus. — 條線斷斷續續。
- [ ] **zona waktu**（時區）Indonesia punya tiga zona waktu. — 印尼有三個時區。
- [ ] **beda**（唔同）Harga di toko itu beda. — 嗰間舖頭嘅價錢唔同。
- [ ] **ulang**（重複、再講）Tolong ulang pertanyaannya. — 唔該重複條問題。
- [ ] Jam sepuluh pagi waktu Jakarta. — 雅加達時間朝早十點。
- [ ] Maaf, koneksi saya putus-putus. — 唔好意思，我條線斷斷續續。
- [ ] Tolong ulang sekali lagi, Pak. — 先生，唔該再講多次。
- [ ] Selamat pagi, Pak. Bapak bisa melihat layar saya? — 早晨，先生。你睇唔睇到我個畫面？
- [ ] Bisa, tetapi koneksinya putus-putus. — 睇到，不過條線斷斷續續。
- [ ] Maaf, Pak. Ini tautan baru. — 唔好意思，先生。呢條係新連結。
- [ ] Sekarang sudah bagus. Apa pertanyaannya? — 而家好喇。條問題係咩？
- [ ] Menurut Bapak, mengapa harga beras naik? — 先生，你認為點解米價會升？
- [ ] Maaf, tolong ulang sekali lagi. — 唔好意思，唔該再講多次。
- [ ] Sekarang ada banyak toko [daring]. — 而家有好多網店。
- [ ] Tolong [ulang], saya belum mengerti. — 唔該再講多次，我仲未明。
- [ ] Saya belum punya [tautan] untuk rapat itu. — 我仲未有嗰個會嘅連結。
- [ ] Zona waktu Bali dan Jakarta beda. — 峇里同雅加達嘅時區唔同。
- [ ] Layar saya terlalu kecil. — 我個螢幕太細。
- [ ] Koneksi pagi ini putus-putus. — 今朝嘅網絡斷斷續續。
- [ ] Tolong ulang sekali lagi. — 唔該再講多次。
- [ ] Wawancaranya jam berapa waktu Jakarta? — 訪問係雅加達時間幾點？
- [ ] Maaf, koneksinya putus-putus. Tolong ulang pertanyaannya. — 唔好意思，條線斷斷續續。唔該重複條問題。

### X-04-3　去到印尼

- [ ] **visa**（簽證）Visa saya belum selesai. — 我個簽證仲未搞掂。
- [ ] **koper**（行李箱）Koper hitam itu punya saya. — 嗰個黑色行李箱係我嘅。
- [ ] **pulsa**（電話儲值額）Saya mau beli pulsa lima puluh ribu. — 我想買五萬盾電話儲值額。
- [ ] **oleh-oleh**（手信）Oleh-oleh ini untuk keluarga saya. — 呢啲手信係畀我屋企人嘅。
- [ ] **antre**（排隊）Kami antre satu jam. — 我哋排咗一個鐘隊。
- [ ] **jemput**（接（人））Tolong jemput saya di bandara. — 唔該嚟機場接我。
- [ ] **kedutaan**（大使館）Kedutaan Australia ada di Jakarta. — 澳洲大使館喺雅加達。
- [ ] **berkunjung**（探訪）Saya mau berkunjung ke rumah nenek. — 我想去探婆婆。
- [ ] Tolong jemput saya jam delapan. — 唔該八點嚟接我。
- [ ] Kami akan berkunjung ke sekolah itu besok. — 我哋聽日會去嗰間學校參觀。
- [ ] Banyak orang antre di depan kedutaan. — 好多人喺大使館前面排隊。
- [ ] Mas Agus, saya sudah di bandara. — Agus 哥，我到咗機場喇。
- [ ] Selamat datang! Saya jemput sekarang. — 歡迎！我而家嚟接你。
- [ ] Terima kasih, Mas. Koper saya dua. — 唔該，哥。我有兩個行李箱。
- [ ] Banyak sekali! Ada apa di koper itu? — 咁多！行李箱入面有咩？
- [ ] Oleh-oleh untuk keluarga Mas. — 畀你屋企人嘅手信。
- [ ] Banyak orang antre di bandara Surabaya kemarin pagi. — 尋日朝早好多人喺泗水機場排隊。
- [ ] Menurut seorang warga, mereka antre lebih dari dua jam. — 據一個市民講，佢哋排咗超過兩個鐘。
- [ ] Ibu Wati mengatakan bahwa anaknya sangat mengantuk. — Wati 女士話佢個細路好眼瞓。
- [ ] Masalah itu terjadi karena tidak ada koneksi di bandara. — 出問題係因為機場冇網絡。
- [ ] Masalah itu selesai jam sebelas siang. — 問題喺朝早十一點搞掂咗。
- [ ] Kami [antre] dua jam di bandara. — 我哋喺機場排咗兩個鐘隊。
- [ ] Anda sudah punya [visa] Indonesia? — 你有印尼簽證未？
- [ ] Di mana saya bisa beli [pulsa]? — 邊度可以買電話儲值額？
- [ ] Tolong jemput saya di hotel besok jam enam pagi. — 唔該聽朝六點嚟酒店接我。
- [ ] Oleh-oleh ini dari Bali, untuk Ibu. — 女士，呢啲手信係由峇里帶返嚟畀你嘅。
- [ ] Koper saya hilang. — 我個行李箱唔見咗。
- [ ] Kedutaan buka jam berapa? — 大使館幾點開門？
- [ ] Saya mau berkunjung ke sekolah Anda. — 我想去你間學校參觀。（用 berkunjung）
- [ ] Tolong jemput saya di bandara jam tujuh malam. — 唔該夜晚七點嚟機場接我。
- [ ] Mereka antre lebih dari [dua] jam. — （按新聞）佢哋排咗超過幾多個鐘？
- [ ] Masalah itu terjadi karena [tidak ada koneksi]. — （按新聞）點解會出事？
- [ ] Banyak orang antre di bandara. — 好多人喺機場排隊。

## 附錄：全部標音

以下標音已和 Wiktionary 的印尼語資料逐詞比對，查得到的全部吻合。專題課的標音另外抽查過 KBBI。查不到讀音資料、請特別留意的有：bêrtêmu、sêbêlas、sêbuah、sêgêlas、sêbotol、sêjuta、sêkilo、sêtiap、mênurut、mêmêsan、mêncari、mêncoba、mênolak、mênyéwa、mêngêcék、têrsêdia、pênonton、kêbêrsihan、kêbanjiran、kêsiangan、mênyiapkan、mênaikkan、mêngêmbalikan、mênyêlêsaikan、jêlaskan、bêrsihkan、mêminjamkan、mêmbêlikan、mêncarikan、mêmbêri、bêrikan、kêpada、mêngunjungi、mênghubungi、mêngikuti、pêrbaiki、bêrcêrita、têrbêsar、têrtinggi、têrmahal、sêtinggi、sêmahal、mêningkat、mêngênal、mênanyakan、mêngumumkan、pêtugas、mêngungsi、mêlaporkan、mênyampaikan、sêjumlah、mêlakukan、mêmastikan、mênimpa、bêrnama、mêmbênarkan、mênêgaskan、mêngungkapkan、mênurutnya、sêlain、sêbaliknya、têrlibat、mêlamar、mêmpêrluas、sêcêpatnya、sêbanyak-banyaknya、bêrbagai、bêrusia、bêrpêngalaman、pêrayaan、mênghormati、bênarkah、mênyêlidiki、têmukan、sêlidiki、mênyêbarkan、sêbarkan、sêbanyak、lêtusan、mêngévakuasi、pênyêlamat、pêmanasan、kêkêringan、pêrburuan、mêndêrita、disêbabkan、mêmbuktikan、mêrantau、pênghargaan、bêrpêndapat、pênêntang、mêwujudkan、mênyimpulkan、mêmpêrkênalkan、surél、mêwawancarai、boléhkah、têrhormat、pêrihal、sêhubungan、mêngulangi、sêbêrapa、sêjauh、pênyêbab、mêlaut、mêningkatkan、mêmvérifikasi、pêdagang、mêngumpulkan、mêragukan、sêparuh、sêpênuhnya、mêmbandingkan、warganét、mêngêluhkan、kêluhkan、mêngênang、bêrdukacita、mêrahasiakan、mêmaksa、sêbutkan、sêlanjutnya、mênolong、kêsaksian、mênjêlang、sêlamatkan、têrbawa、mênanggapi、mênghindari、mêndêsak、bêrtanggung、bêrkoméntar、mêrêsmikan、mênêkankan、mênandatangani、rêsmikan、mêmbingungkan、mêngakibatkan、mênéwaskan、mênghancurkan、mêmadamkan、mênyêbut、mênirukan、pêrkêmbangan、bêrulang、sêmula、bêrimbang、mêmihak、mênyêrah、mêrévisi、mênyêsal、mêmpêrbarui、pêrbarui、têrlêpas、mêlanggar、mêliput、mênêrbitkan、mênyêluruh、têrbitkan。

看到不對的，直接圈出來。

- L0-01-1：kué、énak、bêsar、ênam
- L0-01-4：dêngan、mêngantuk
- L0-01-5：êmpat
- L1-01-1：sêlamat、soré、têrima kasih
- L1-01-2：têman
- L1-01-3：nêgara、bêrtêmu、sênang
- L1-02-1：dêlapan、sêmbilan、sêpuluh、télépon、bêrapa
- L1-02-2：sêbêlas、bêlas
- L1-02-3：ékor、sêorang、sêékor、sêbuah、sêratus
- L1-03-1：méja、kêcil、péndék
- L1-03-2：mérah、sêpatu、bêrsih
- L1-03-3：dompét、kaméra、ponsél
- L1-04-1：kêluarga
- L1-04-2：pêrêmpuan、mênikah
- L1-04-3：mêréka、nénék、kakék、bêrsama
- L1-05-1：goréng
- L1-05-2：téh、és、gêlas、sêgêlas、sêbotol
- L1-05-3：pêdas、réstoran、pêsan
- L1-06-1：sêtêngah、léwat、mênit、sêlêsai
- L1-06-2：bêlum、kêmarin、bésok、sêkarang
- L1-06-3：Sênin、Sêlasa、Fébruari、Marêt、Méi、Séptémbêr、Oktobêr、Novémbêr、Désémbêr
- L1-07-1：hotél、dêkat、sêbêlah、dêpan、bêlakang
- L1-07-2：kê、pêrgi、kêréta、tikét
- L1-07-3：pêrmisi、bélok、têrus
- L1-08-1：bêli、sêribu、sêjuta
- L1-08-2：lêbih、têrlalu、boléh、sêkali
- L1-08-3：bêras、jêruk、pênjual、pêmbêli、sêmua、sêkilo
- L1-09-1：bêkêrja、bêlajar、bêrbicara、bêrangkat
- L1-09-2：sêdang、bêrmain、bêristirahat、sêkolah、sêndiri
- L1-09-3：rêncana、sêtiap、sêlalu、sêring、sêbêlum、sêtêlah
- L1-10-1：tau、mêngêrti、bênar、sêtuju、pêrcaya、bêrita、têtapi
- L1-10-2：pêrnah、désa、luar nêgêri
- L1-10-3：kêluar、mêrokok
- L1-11-1：mêngapa、karêna、narasumbêr、pêkêrjaan、pêrtanyaan
- L1-11-2：mênulis、mêmbaca、mêlihat、mêndêngar、mênjawab、mêmbuat、mêmbantu、artikêl、dêngar
- L1-11-3：têntang、pêndapat、mênurut、pênting、pêmêrintah、mêrêkam
- L1-12-1：têrjadi
- L1-12-2：oléh、jêmbatan、mêntêri、gêdung
- L1-12-3：konfêrénsi pérs、mêngatakan、sumbêr、kêjadian
- L2-01-1：mêmbêli、mêmbayar、mêmbawa、mêmêsan、mêmakai、mêmilih、mêmotong
- L2-01-2：mênjual、mêncari、mêncoba、mênunggu、mênêrima、mêndapat、mênolak、mênjadi、têrima
- L2-01-3：mêngambil、mêngirim、mêngubah、mêngundang、mênyéwa、mênyimpan、mêngêcék、mêmasak、séwa、cék
- L2-02-1：pakét、kêmudian
- L2-02-2：dokumén、sêgêra
- L2-02-3：têrlambat、têrtinggal、têrbuka、têrtutup、têrkênal、têrtarik、têrsêdia
- L2-03-2：pênulis、pêmbaca、pêkêrja、pêtani、pêmain、pênonton、pêngusaha、pêngêmudi
- L2-03-3：pêndidikan、pêlayanan、pêmbangunan、pêrusahaan、pêrtêmuan、pêrjalanan、pêrubahan、pêrtandingan
- L2-04-1：kêséhatan、kêbêrsihan、kêamanan、kêsêmpatan、kêhidupan、kêcêlakaan、kêputusan、kêsulitan、séhat
- L2-04-2：kêhilangan、kêhujanan、kêdinginan、kêpanasan、kêtinggalan、kêbanjiran、kêsiangan、jakét
- L2-04-3：doktêr、dêmam、apoték、pêrlu、pasién
- L2-05-1：mênjêlaskan、mêmbêrsihkan、mênyiapkan、mênaikkan、mênurunkan、mêngêmbalikan、mênyêlêsaikan、mênggunakan、jêlas、kêmbali、jêlaskan、bêrsihkan
- L2-05-2：mêmbêrikan、mêminjamkan、mênunjukkan、mêmbêlikan、mêmbuatkan、mêncarikan、mêminjam、mêmbêri、bêrikan、kêpada
- L2-05-3：mêngunjungi、mênghubungi、mêngikuti、mênêmui、mêngêtahui、mêngalami、mênghadiri、mêmpêrbaiki、pêrbaiki
- L2-06-1：têtap
- L2-06-2：kêtika、sêjak、sêlama、bêrcêrita、cêrita
- L2-06-3：mêskipun、sêhingga、bêrhasil
- L2-07-1：rêndah、cêpat、populér、pênduduk、têrbêsar、têrtinggi、têrmahal、têrbaik、têrkêcil
- L2-07-2：sêpêrti、bêrbéda、pêrsén、sêtinggi、sêmahal、sêbêsar
- L2-07-3：sêmakin、mêningkat、mênurun、ékonomi
- L2-08-1：mêngênal、bêrbagi、bêrgabung、bêrdiskusi、têtangga
- L2-08-2：mênyatakan、mênanyakan、mênambahkan、mêngaku、mêmbantah、mêngumumkan、mêminta
- L2-08-3：pêrnyataan、rêsmi
- L2-09-1：macêt、sêpéda motor、kêndaraan、sêpi
- L2-09-2：mêmbuang
- L2-09-3：bêncana、gêmpa、pêtugas、mêngungsi、mêrupakan
- L2-10-1：présidén、gubêrnur、pêmilihan
- L2-10-2：têrsangka、pêngadilan、mênangkap、mêncuri
- L2-10-3：mêlaporkan、mênyampaikan、bêrlangsung、sêkitar、sêjumlah、têrkait
- L2-11-1：têrsêbut、bêbêrapa、sêluruh、sêbagian
- L2-11-2：mêlakukan、prosés、kêgiatan、daérah
- L2-11-3：bêrharap、mêmastikan、mêngadakan、mêlalui、mêngênai、mêmbuka、mênutup、mêmbangun
- L3-01-1：têlah、pêristiwa、sêtêmpat、mênimpa、têrlêtak
- L3-01-2：kêpala、lêmbaga、bêrnama
- L3-01-3：kêtêrangan、mêmbênarkan、mênêgaskan、mêngungkapkan、mêmpêrkirakan、mênurutnya、sêmêntara itu、dêmikian
- L3-02-1：têrhadap、kêbijakan
- L3-02-2：mêlainkan、sêrta、sêlain、kêlompok
- L3-02-3：sêbab、oléh sêbab itu、dêngan dêmikian、sêbaliknya、mênyêbabkan、mêncêgah
- L3-03-1：parlêmén、kampanyê、têrpilih
- L3-03-2：dêmi、démonstrasi、mênuntut
- L3-03-3：pêjabat、mêmêriksa、têrlibat、pêriksa
- L3-04-1：pêrtumbuhan、ékspor、mêncapai
- L3-04-2：pêngangguran、mêlamar、tênaga kêrja、lapangan kêrja、mêmpêrluas、mêmpêrpanjang、mêmpêrmudah
- L3-04-3：konsumén、mérêk、pêrdagangan、kêuntungan、kêrugian、sêcêpatnya、sêbanyak-banyaknya
- L3-05-1：bêrbagai、kêmiskinan、kêsênjangan、kêbutuhan
- L3-05-2：béasiswa、univêrsitas、mêraih、bêrusia、bêrkualitas、bêrpêngalaman
- L3-05-3：gêréja、pêrayaan、mênghormati、bênarkah
- L3-06-1：pêlaku、pêncurian、pêmbunuhan、mênyêlidiki、mênêmukan、téwas、sênjata、têmukan、mêninggal、sêlidiki
- L3-06-2：têrdakwa、pênjara、dênda、têrpidana
- L3-06-3：sêbaiknya、pênipuan、média sosial、mênyêbarkan、kêliru、sêbarkan
- L3-07-1：sêbanyak、lêtusan、pêngungsi、mêngévakuasi、pênyêlamatan、bêrat、pênyêlamat
- L3-07-2：pêmanasan global、énérgi、kêkêringan、mêlindungi、bêrkêlanjutan
- L3-07-3：pêrburuan、mêngurangi
- L3-08-1：gêjala、mênular、pênyakit、pêncêgahan、mêndêrita、disêbabkan
- L3-08-2：kêmungkinan、pênêlitian、pênêliti、téknologi、mêmbuktikan、têrbukti
- L3-08-3：méntal、strés、kêbiasaan、sêimbang、mêrawat、bêrjalan kaki
- L3-09-1：intêrnasional、duta bêsar、kêrja sama、pêrbatasan、pêrdamaian、sêpakat、kêdua、kêtiga、pêrtama
- L3-09-2：têmpat、mêrantau
- L3-09-3：sêbagai、sêni、pênyanyi、paméran、pênghargaan、kênal
- L3-10-1：sêharusnya、éditorial、mênilai、bêrpêndapat、objéktif、pêndukung、pênêntang
- L3-10-2：pêngalaman、pêrjuangan、sêdêrhana、mêwujudkan
- L3-10-3：sêcara、mênyimpulkan、rédaksi、édisi
- L4-01-1：bêrsêdia、bêrkênan、bêrtanya、sêbêntar、mêngganggu、bêrjalan
- L4-01-2：mêmpêrkênalkan、rêkaman、surél、mêwawancarai、kêbêratan、boléhkah、rêkam、pêr
- L4-01-3：têrhormat、pêrihal、sêhubungan dêngan、mênantikan
- L4-02-1：mêngulangi、pêlan、nêlayan、pêndapatan、kêtua
- L4-02-2：sêbêrapa、sêjauh、pênyêbab、mêngatasi、mêlaut
- L4-02-3：mêncatat、lêngkap、mênyusun、mêningkatkan
- L4-03-1：bêrdasarkan、sêsuai、mêmvérifikasi、têrcatat、survéi、vérifikasi、pêdagang、kênaikan、mêngumpulkan
- L4-03-2：têrnyata、mêragukan、bêrtêntangan、kêbênaran、sêbênarnya、mémang
- L4-03-3：sêparuh、tabêl、têrdiri、mênghitung
- L4-04-1：mêrasa、kêcéwa、bêrsêpéda
- L4-04-2：sêpêndapat、sêpênuhnya、mêndukung、argumén、mêmbandingkan、bêrlaku
- L4-04-3：réspondén、warganét、bêragam、mêngêluhkan、mênyambut、sêbagian bêsar、kêluhan、kêluhkan
- L4-05-1：bêrduka、pêrasaan、mênangis、mêngênang、bêrdukacita、kênang、sêmoga、évakuasi
- L4-05-2：pêrsêtujuan、idéntitas、mêrahasiakan、mêmaksa、bêrhak、kêcuali、sêbutkan
- L4-05-3：sêlanjutnya、mênolong、kêsaksian、dêtik、mêngingat、mênjêlang、sêlamatkan、têrbawa
- L4-06-1：mêngajukan、modêrator、sési、mênyinggung、têgas、pênumpang
- L4-06-2：mênanggapi、mênghindari、koméntar、ênggan、mêndêsak、bêrtanggung jawab、évaluasi、bêrkoméntar、dêsak
- L4-06-3：mêrêsmikan、mênêkankan、mênyoroti、mênandatangani、kêsêpakatan、targét、rêsmikan、sêjalan
- L4-07-1：mênarik、pêmbukaan、têpat、mêmbingungkan、têrbakar
- L4-07-2：kêndati、kêrap、têngah
- L4-07-3：mêngakibatkan、mênéwaskan、mênghancurkan、têrluka、kêrusakan、mêmadamkan、kêbakaran、pêmadam
- L4-08-1：mênyêbut、mêngutip、mênirukan、sêraya、pêrawat、sêbut
- L4-08-2：latar bêlakang、sêjarah、pêrkêmbangan、kêlanjutan、kontéks、bêrulang、sêmula、rêncanakan
- L4-08-3：bêrimbang、nétral、mêmihak、mênyunting、tênggat、pênyunting
- L4-09-1：gêlap、têrang、kêras、lêmbut、sêolah-olah、pêrahu、têrlihat、têrdêngar
- L4-09-2：sênyum、rêndah hati、sêmangat、mênyêrah、têrsênyum、pêmbuat
- L4-09-3：masa dêpan、kênangan、pêran、génêrasi、mêngabdi、bêrjuang、mêngajar
- L4-10-1：sêandainya、kêsalahan、pêrmintaan maaf、mêrévisi、mêncabut、mênyêsal、mêmpêrbarui、révisi、pêrbarui
- L4-10-2：étika、kodê étik、kêpêntingan、indêpéndên、kêpêrcayaan、têkanan、mênjaga、têrlêpas dari、mêlanggar
- L4-10-3：mêliput、mênêrbitkan、têrbit、mênyêluruh、mêndalam、pênulisan、pênutup、têrbitkan
- X-01-1：télévisi、préséntasi、invéstigasi、koléksi、opêrasi
- X-01-2：kréativitas
- X-01-3：pêta
- X-02-1：taogé、kécap、kwétiau
- X-02-2：Imlék、klênténg、téko、loténg、bécak
- X-02-3：kênyang
- X-03-1：bangêt、kênapa、gué
- X-03-2：déh
- X-03-3：têlat、oké、bêntar、kêtêmu
- X-04-1：média、sêdikit
- X-04-2：konéksi、béda
- X-04-3：kopêr、oléh-oléh、antré、jêmput、kêdutaan、bêrkunjung
