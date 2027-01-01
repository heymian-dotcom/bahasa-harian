/** 匯總全部課程的 needsReview，寫成 docs/REVIEW.md，給印尼語母語者逐條核對。 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Lesson, Syllabus } from '../src/lib/types.ts'
import { resolvePath } from '../src/lib/validate/lesson.ts'
import { readContent } from './read-content.ts'
import unverified from './pron-unverified.json' with { type: 'json' }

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

/** 用 Wiktionary 的印尼語資料（kaikki.org）逐詞比對時，查不到讀音的詞。 */
const NO_ENTRY = unverified.join('、')

/** 全部含 e 的詞，按課列出標音，方便一眼掃過。 */
const prons = (content.syllabus as Syllabus).units
  .flatMap((u) => u.lessons)
  .map((l) => ({ id: l.id, list: [...l.words, ...(l.forms ?? [])].flatMap((w) => w.pron ?? []) }))
  .filter(({ list }) => list.length > 0)
  .map(({ id, list }) => `- ${id}：${list.join('、')}`)

/** 專題課未經母語者看過，所以連例句、對話和題目全部列出。 */
const unchecked = lessons
  .filter((l) => l.id.startsWith('X'))
  .map((l) => {
    const task = l.journalistTask
    const lines = [
      ...l.words.map((w) => `**${w.text}**（${w.yue}）${w.example.id} — ${w.example.yue}`),
      ...[...l.grammar.examples, ...l.dialogue, ...(task?.lines ?? [])].map((s) => `${s.id} — ${s.yue}`),
      ...[...l.exercises, ...(task?.exercises ?? [])].map((x) =>
        `${x.type === 'speak' || x.type === 'dictation' ? x.text : x.type === 'fill' ? x.sentence.replace('___', `[${x.answer}]`) : x.answer} — ${'yue' in x ? x.yue : ''}`),
    ]
    return `### ${l.id}　${l.title}\n\n${lines.map((t) => `- [ ] ${t}`).join('\n')}`
  })

const text = `# 待核對清單

給印尼語母語者。以下 ${items.length} 項是課程中沒有十足把握的地方，分布在 ${sections.length} 課。請逐條剔選，並在「核對結果」寫「正確」或寫出應有的寫法。

*For native speakers of Indonesian: please check each item, tick it, and write “OK” or the correct form after 核對結果.*

*Untuk penutur asli bahasa Indonesia: mohon periksa setiap butir di bawah ini. Tandai kotaknya, lalu tulis "benar" atau tuliskan bentuk yang tepat di "核對結果".*

標音符號：ê ＝ /ə/（besar），é ＝ /e/ 或 /ɛ/（enak）。

核對後，改 \`content/<級>/<課號>.json\` 相應的位置（標音錯的話，\`content/syllabus.json\` 也要改），刪走該條 \`needsReview\`，跑 \`npm run check\`，再跑 \`node scripts/collect-review.ts\` 更新本檔。

${sections.join('\n\n')}

## 專題課：請逐句核對

專題 ${unchecked.length} 課在 2027 年 1 月加入，只核對過字典和參考資料，未經母語者看過。*All sentences in the ${unchecked.length} extra lessons are listed below; none has been checked by a native speaker yet.*

${unchecked.join('\n\n')}

## 附錄：全部標音

以下標音已和 Wiktionary 的印尼語資料逐詞比對，查得到的全部吻合。專題課的標音另外抽查過 KBBI。查不到讀音資料、請特別留意的有：${NO_ENTRY}。

看到不對的，直接圈出來。

${prons.join('\n')}
`
writeFileSync(join(import.meta.dirname, '..', 'docs', 'REVIEW.md'), text)
console.log(`docs/REVIEW.md：${items.length} 項`)
