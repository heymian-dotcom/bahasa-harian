/** 匯總全部課程的 needsReview，寫成 docs/REVIEW.md，給印尼語母語者逐條核對。 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Lesson, Syllabus } from '../src/lib/types.ts'
import { resolvePath } from '../src/lib/validate/lesson.ts'
import { readContent } from './read-content.ts'

const content = readContent()
const lessons = Object.values(content.lessons) as Lesson[]
const items = lessons.flatMap((l) => (l.needsReview ?? []).map((r) => ({ lesson: l, ...r })))

/** 指住的那一處現在寫甚麼；太長就截短，物件就取印尼語部分。 */
function current(lesson: Lesson, path: string): string {
  const value = resolvePath(lesson, path)
  const word = path.match(/^words\[(\d+)\]/)?.[1]
  const label = word ? `**${lesson.words[Number(word)]?.text}** — ` : ''
  const record = typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : undefined
  const text =
    typeof value === 'string' ? value : String(record?.['text'] ?? record?.['answer'] ?? record?.['id'] ?? JSON.stringify(value))
  const flat = text.replace(/\s+/g, ' ').replaceAll('|', '\\|')
  return label + (flat.length > 120 ? `${flat.slice(0, 120)}…` : flat)
}

const sections = lessons
  .filter((l) => l.needsReview?.length)
  .map((l) => {
    const rows = items
      .filter((i) => i.lesson.id === l.id)
      .map((i) => `- [ ] ${current(l, i.path)}\n  - ${i.reason}\n  - 位置：\`${i.path}\`\n  - 核對結果：`)
    return `## ${l.id}　${l.title}\n\n${rows.join('\n')}`
  })

/** 2026-12-28 用 Wiktionary 的印尼語資料（kaikki.org）逐詞比對時，查不到條目的詞。 */
const NO_ENTRY =
  'bêrtêmu、sêbêlas、sêbuah、sêgêlas、sêbotol、sêjuta、sêkilo、mênurut；L2 無讀音資料的 mêmêsan、mêncari、mêncoba、mênolak、mênyéwa、mêngêcék、têrsêdia、pênonton、kêbêrsihan、kêbanjiran、kêsiangan、mênyiapkan、mênaikkan、mêngêmbalikan、mênyêlêsaikan、mêminjamkan、mêmbêlikan、mêncarikan、mêmbêri、mêngunjungi、mênghubungi、mêngikuti、bêrcêrita、têrbêsar、têrtinggi、têrmahal、sêtinggi、sêmahal、mêningkat、mêngênal、mênanyakan、mêngumumkan、pêtugas、mêngungsi、mêlaporkan、mênyampaikan、sêjumlah；L3 無讀音資料的 mênimpa、bêrnama、mêmbênarkan、mênêgaskan、mêngungkapkan、mênurutnya、sêlain、sêbaliknya、têrlibat、mêlamar、mêmpêrluas、sêcêpatnya、sêbanyak、bêrbagai、bêrusia、bêrpêngalaman、pêrayaan、mênghormati、bênarkah、mênyêlidiki、têmukan、mênyêbarkan、lêtusan、mêngévakuasi、pêmanasan、kêkêringan、pêrburuan、mêndêrita、mêmbuktikan、mêrantau、pênghargaan、bêrpêndapat、pênêntang、mêwujudkan、mênyimpulkan；聽辨詞 ngêri、kêrat、landai、galah、sulam、tukan、nata'

/** 全部含 e 的詞，按課列出標音，方便一眼掃過。 */
const prons = (content.syllabus as Syllabus).units
  .flatMap((u) => u.lessons)
  .map((l) => ({ id: l.id, list: [...l.words, ...(l.forms ?? [])].flatMap((w) => w.pron ?? []) }))
  .filter(({ list }) => list.length > 0)
  .map(({ id, list }) => `- ${id}：${list.join('、')}`)

const text = `# 待核對清單

給印尼語母語者。以下 ${items.length} 項是課程中沒有十足把握的地方，分布在 ${sections.length} 課。請逐條剔選，並在「核對結果」寫「正確」或寫出應有的寫法。

*For native speakers of Indonesian: please check each item, tick it, and write “OK” or the correct form after 核對結果.*

*Untuk penutur asli bahasa Indonesia: mohon periksa setiap butir di bawah ini. Tandai kotaknya, lalu tulis "benar" atau tuliskan bentuk yang tepat di "核對結果".*

標音符號：ê ＝ /ə/（besar），é ＝ /e/ 或 /ɛ/（enak）。

核對後，改 \`content/<級>/<課號>.json\` 相應的位置（標音錯的話，\`content/syllabus.json\` 也要改），刪走該條 \`needsReview\`，跑 \`npm run check\`，再跑 \`node scripts/collect-review.ts\` 更新本檔。

${sections.join('\n\n')}

## 附錄：全部標音

以下標音已和 Wiktionary 的印尼語資料逐詞比對，查得到的全部吻合；未能連上 KBBI。查不到條目、請特別留意的有：${NO_ENTRY}。

看到不對的，直接圈出來。

${prons.join('\n')}
`
writeFileSync(join(import.meta.dirname, '..', 'docs', 'REVIEW.md'), text)
console.log(`docs/REVIEW.md：${items.length} 項`)
