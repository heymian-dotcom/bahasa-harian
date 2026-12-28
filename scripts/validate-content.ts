/** npm run validate:content [-- L1-02]：可加課號前綴，只顯示那部分的錯誤。 */
import { validateCourse } from '../src/lib/validate/course.ts'
import { readContent } from './read-content.ts'

const LIMIT = 30
const filter = process.argv[2]

try {
  const raw = readContent()
  const issues = validateCourse(raw).filter((i) => !filter || i.file.includes(filter))
  if (issues.length === 0) {
    console.log(`內容驗證通過：${Object.keys(raw.lessons).length} 課`)
  } else {
    for (const i of issues.slice(0, LIMIT)) console.error(`${i.file} ${i.path}: ${i.message}`)
    if (issues.length > LIMIT) console.error(`……另有 ${issues.length - LIMIT} 個錯誤`)
    process.exitCode = 1
  }
} catch (e) {
  console.error((e as Error).message)
  process.exitCode = 1
}
