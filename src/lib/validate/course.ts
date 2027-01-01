import type { FocusMap, Lesson, NameEntry, PairEntry, Syllabus } from '../types.ts'
import { addLessonEntries, emptyLexicon, type Lexicon } from '../lexicon.ts'
import { hasE } from '../text.ts'
import { pairKeys } from './exercises.ts'
import { pronProblem } from './language.ts'
import { allExercises, lessonProblems } from './lesson.ts'
import { focusShape, lessonShape, namesShape, pairsShape, syllabusShape } from './schemas.ts'
import type { Problem } from './shape.ts'

export type RawContent = {
  syllabus: unknown
  names: unknown
  pairs: unknown
  focus: unknown
  /** 檔名 → JSON */
  lessons: Record<string, unknown>
}

export type Issue = Problem & { file: string }

const at = (file: string, problems: Problem[]): Issue[] => problems.map((p) => ({ file, ...p }))

export function validateCourse(raw: RawContent): Issue[] {
  const shared = [
    ...at('syllabus.json', syllabusShape(raw.syllabus, '')),
    ...at('names.json', namesShape(raw.names, '')),
    ...at('pairs.json', pairsShape(raw.pairs, '')),
    ...at('focus.json', focusShape(raw.focus, '')),
  ]
  if (shared.length) return shared

  const syllabus = raw.syllabus as Syllabus
  const names = raw.names as NameEntry[]
  const pairs = raw.pairs as PairEntry[]
  const focus = raw.focus as FocusMap
  const issues: Issue[] = [
    ...syllabusIssues(syllabus),
    ...names.flatMap((n, i) => {
      const message = hasE(n.text) ? pronProblem(n.text, n.pron) : undefined
      return message ? [{ file: 'names.json', path: `[${i}]`, message }] : []
    }),
    ...pairs.flatMap((p, i) =>
      [p.a, p.b].flatMap((o) => {
        const message = pronProblem(o.text, o.pron)
        return message ? [{ file: 'pairs.json', path: `[${i}]`, message }] : []
      }),
    ),
  ]

  const byId = new Map<string, { file: string; lesson: Lesson }>()
  for (const [file, value] of Object.entries(raw.lessons)) {
    const problems = lessonShape(value, '')
    if (problems.length) {
      issues.push(...at(file, problems))
      continue
    }
    const lesson = value as Lesson
    if (!file.endsWith(`${lesson.id}.json`)) {
      issues.push({ file, path: 'id', message: `檔名要和 id「${lesson.id}」一致` })
    }
    byId.set(lesson.id, { file, lesson })
  }
  issues.push(...duplicateIds([...byId.values()]))

  const lexicon = emptyLexicon(names)
  const pairBank = pairKeys(pairs)
  const planned = new Set<string>()
  const extras = new Set(syllabus.levels.filter((l) => l.extra).map((l) => l.id))
  for (const unit of syllabus.units) {
    const extra = extras.has(unit.level)
    // 專題單元各自獨立：只可用 after 那一課或之前的詞，加本單元的詞。
    const known = extra ? emptyLexicon(names) : lexicon
    if (extra && !addUntil(known, syllabus, unit.after)) {
      issues.push({ file: 'syllabus.json', path: unit.id, message: '專題要有 after，而且要是正課的課號' })
    }
    unit.lessons.forEach((plan) => {
      planned.add(plan.id)
      // 未寫好的課也按分配表計入，後面的課才可以先寫。
      addLessonEntries(known, plan)
      const entry = byId.get(plan.id)
      if (!entry) return
      const { file, lesson } = entry
      if (lesson.unit !== unit.id) {
        issues.push({ file, path: 'unit', message: `應該是「${unit.id}」` })
      }
      issues.push(...at(file, lessonProblems(lesson, { lexicon: known, focus, pairBank, plan, extra })))
    })
  }
  for (const { file, lesson } of byId.values()) {
    if (!planned.has(lesson.id)) issues.push({ file, path: 'id', message: 'syllabus.json 沒有這一課' })
  }
  return issues
}

/** 加入由第一課到 after（包括）教過的詞；找不到 after 就回傳 false。 */
function addUntil(lexicon: Lexicon, syllabus: Syllabus, after: string | undefined): boolean {
  for (const lesson of syllabus.units.flatMap((u) => u.lessons)) {
    addLessonEntries(lexicon, lesson)
    if (lesson.id === after) return true
  }
  return false
}

/** 分配表本身：標音齊全、同一個詞不可教兩次。 */
function syllabusIssues(syllabus: Syllabus): Issue[] {
  const seen = new Map<string, string>()
  const out: Issue[] = []
  for (const unit of syllabus.units.filter((u) => u.level !== 'L0')) {
    const last = unit.lessons.at(-1)
    if (last && !last.task) {
      out.push({ file: 'syllabus.json', path: last.id, message: '每單元最後一課要有記者任務' })
    }
  }
  for (const lesson of syllabus.units.flatMap((u) => u.lessons)) {
    for (const entry of [...lesson.words, ...(lesson.forms ?? [])]) {
      const key = entry.text.toLowerCase()
      const add = (message: string) =>
        out.push({ file: 'syllabus.json', path: lesson.id, message })
      const first = seen.get(key)
      if (first) add(`「${entry.text}」已在 ${first} 教過`)
      else seen.set(key, lesson.id)
      const problem = pronProblem(entry.text, entry.pron)
      if (problem) add(problem)
    }
  }
  return out
}

function duplicateIds(entries: { file: string; lesson: Lesson }[]): Issue[] {
  const seen = new Map<string, string>()
  const out: Issue[] = []
  const check = (kind: string, id: string, file: string, path: string) => {
    const key = `${kind}:${id}`
    const first = seen.get(key)
    if (first) out.push({ file, path, message: `id「${id}」重複（${first}）` })
    else seen.set(key, file)
  }
  for (const { file, lesson } of entries) {
    lesson.words.forEach((w, i) => check('word', w.id, file, `words[${i}].id`))
    for (const { x, path } of allExercises(lesson)) {
      check('exercise', x.id, file, `${path}.id`)
      if (!x.id.startsWith(`${lesson.id}-`)) {
        out.push({ file, path: `${path}.id`, message: `要以「${lesson.id}-」開頭` })
      }
    }
  }
  return out
}
