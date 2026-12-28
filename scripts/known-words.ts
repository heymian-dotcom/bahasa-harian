/** node scripts/known-words.ts L1-05-2：列出直到該課（包括該課）可以用的詞。 */
import type { Syllabus } from '../src/lib/types.ts'
import { readContent } from './read-content.ts'

const target = process.argv[2]
const { syllabus, names } = readContent()
const lessons = (syllabus as Syllabus).units.flatMap((u) => u.lessons)
const end = lessons.findIndex((l) => l.id === target)
if (end < 0) {
  console.error('用法：node scripts/known-words.ts <課號>')
  process.exit(1)
}
const show = (l: (typeof lessons)[number]) =>
  [...l.words, ...(l.forms ?? [])].map((w) => w.pron ?? w.text).join(', ')
for (const l of lessons.slice(0, end)) console.log(`${l.id}  ${show(l)}`)
console.log(`\n本課 ${target}：${show(lessons[end]!)}`)
console.log(`\n人名地名：${(names as { text: string }[]).map((n) => n.text).join(', ')}`)
