# 待核對清單

給印尼語母語者。以下 10 項是課程中沒有十足把握的地方，分布在 9 課。請逐條剔選，並在「核對結果」寫「正確」或寫出應有的寫法。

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

## L4-10-2　記者操守

- [ ] **independen** — indêpéndên
  - independen 首尾兩個 e 是否應讀 é（indépéndén），而不是 ê？ ／ Should independen be pronounced with é throughout (indépéndén) rather than schwa in the first and last syllables?
  - 位置：`words[4].pron`
  - 核對結果：
- [ ] **kode etik** — kodê étik
  - kode 的 e：Wiktionary 標 /ə/（kodê），也有人讀 kodé，請確認。 ／ Is the e in “kode” a schwa (kodê, as Wiktionary gives it) or é (kodé)?
  - 位置：`words[1].pron`
  - 核對結果：

## 附錄：全部標音

以下標音已和 Wiktionary 的印尼語資料逐詞比對，查得到的全部吻合；未能連上 KBBI。查不到讀音資料、請特別留意的有：bêrtêmu、sêbêlas、sêbuah、sêgêlas、sêbotol、sêjuta、sêkilo、sêtiap、mênurut、mêmêsan、mêncari、mêncoba、mênolak、mênyéwa、mêngêcék、têrsêdia、pênonton、kêbêrsihan、kêbanjiran、kêsiangan、mênyiapkan、mênaikkan、mêngêmbalikan、mênyêlêsaikan、jêlaskan、bêrsihkan、mêminjamkan、mêmbêlikan、mêncarikan、mêmbêri、bêrikan、kêpada、mêngunjungi、mênghubungi、mêngikuti、pêrbaiki、bêrcêrita、têrbêsar、têrtinggi、têrmahal、sêtinggi、sêmahal、mêningkat、mêngênal、mênanyakan、mêngumumkan、pêtugas、mêngungsi、mêlaporkan、mênyampaikan、sêjumlah、mêlakukan、mêmastikan、mênimpa、bêrnama、mêmbênarkan、mênêgaskan、mêngungkapkan、mênurutnya、sêlain、sêbaliknya、têrlibat、mêlamar、mêmpêrluas、sêcêpatnya、sêbanyak-banyaknya、bêrbagai、bêrusia、bêrpêngalaman、pêrayaan、mênghormati、bênarkah、mênyêlidiki、têmukan、sêlidiki、mênyêbarkan、sêbarkan、sêbanyak、lêtusan、mêngévakuasi、pênyêlamat、pêmanasan、kêkêringan、pêrburuan、mêndêrita、disêbabkan、mêmbuktikan、mêrantau、pênghargaan、bêrpêndapat、pênêntang、mêwujudkan、mênyimpulkan、mêmpêrkênalkan、surél、mêwawancarai、boléhkah、têrhormat、pêrihal、sêhubungan、mêngulangi、sêbêrapa、sêjauh、pênyêbab、mêlaut、mêningkatkan、mêmvérifikasi、pêdagang、mêngumpulkan、mêragukan、sêparuh、sêpênuhnya、mêmbandingkan、warganét、mêngêluhkan、kêluhkan、mêngênang、bêrdukacita、mêrahasiakan、mêmaksa、sêbutkan、sêlanjutnya、mênolong、kêsaksian、mênjêlang、sêlamatkan、têrbawa、mênanggapi、mênghindari、mêndêsak、bêrtanggung、bêrkoméntar、mêrêsmikan、mênêkankan、mênandatangani、rêsmikan、mêmbingungkan、mêngakibatkan、mênéwaskan、mênghancurkan、mêmadamkan、mênyêbut、mênirukan、pêrkêmbangan、bêrulang、sêmula、bêrimbang、mêmihak、mênyêrah、mêrévisi、mênyêsal、mêmpêrbarui、pêrbarui、têrlêpas、mêlanggar、mêliput、mênêrbitkan、mênyêluruh、têrbitkan。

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
