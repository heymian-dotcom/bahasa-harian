import type { Exercise, FocusMap, Lesson, SyllabusLesson } from '../types.ts'
import { resolveToken, type Lexicon } from '../lexicon.ts'
import { hasE, normalize, tokenize } from '../text.ts'
import { exerciseProblems, taughtTexts } from './exercises.ts'
import { pronProblem, simplifiedProblem, writtenChineseProblem } from './language.ts'
import type { Problem } from './shape.ts'

export const WORDS_PER_LESSON = [6, 8] as const
export const EXERCISES_PER_LESSON = [8, 12] as const
export const EXERCISE_TYPES = ['minimalPair', 'dictation', 'order', 'fill', 'translate', 'speak']

export type LessonContext = {
  /** 直到本課（包括本課）為止教過的詞。 */
  lexicon: Lexicon
  focus: FocusMap
  pairBank: Set<string>
  plan?: SyllabusLesson
  /** 專題課：沒有合成音檔，所以不設聽寫和聽辨。 */
  extra?: boolean
}

const between = (n: number, [min, max]: readonly [number, number]) => n >= min && n <= max

export function lessonProblems(lesson: Lesson, ctx: LessonContext): Problem[] {
  const out: Problem[] = []
  const add = (path: string, message: string | undefined) => {
    if (message) out.push({ path, message })
  }
  const all = allExercises(lesson)

  counts(lesson, add, ctx.extra)
  if (ctx.plan) matchesPlan(lesson, ctx.plan, add)

  lesson.words.forEach((w, i) => {
    add(`words[${i}].pron`, pronProblem(w.text, w.pron))
    if (w.id !== normalize(w.text).replaceAll(' ', '-')) {
      add(`words[${i}].id`, `應該是「${normalize(w.text).replaceAll(' ', '-')}」`)
    }
  })
  lesson.forms?.forEach((f, i) => add(`forms[${i}].pron`, pronProblem(f.text, f.pron)))

  for (const { path, text } of indonesianTexts(lesson, all)) {
    for (const token of tokenize(text)) {
      const pron = resolveToken(ctx.lexicon, token)
      if (pron === undefined) add(path, `未教先用：「${token}」（${text}）`)
      else if (hasE(pron)) add(path, `「${token}」有 e 但詞庫沒有標音`)
    }
  }

  const focusIds = [
    { path: 'grammar.focus', id: lesson.grammar.focus },
    ...all.map(({ x, path }) => ({ path: `${path}.focus`, id: x.focus })),
  ]
  for (const { path, id } of focusIds) {
    if (!ctx.focus[id]) add(path, `focus.json 沒有「${id}」`)
  }

  for (const { x, path } of all) {
    out.push(...exerciseProblems(x, path, ctx.pairBank, lesson.contrasts))
    if (x.type === 'minimalPair') {
      x.options.forEach((o, i) => add(`${path}.options[${i}].pron`, pronProblem(o.text, o.pron)))
    }
  }
  unusedWords(lesson, all, add)
  chineseProblems(lesson, add)
  lesson.needsReview?.forEach((r, i) => {
    if (resolvePath(lesson, r.path) === undefined) add(`needsReview[${i}].path`, `找不到 ${r.path}`)
  })
  return out
}

type Add = (path: string, message: string | undefined) => void

export function allExercises(lesson: Lesson): { x: Exercise; path: string }[] {
  return [
    ...lesson.exercises.map((x, i) => ({ x, path: `exercises[${i}]` })),
    ...(lesson.journalistTask?.exercises ?? []).map((x, i) => ({
      x,
      path: `journalistTask.exercises[${i}]`,
    })),
  ]
}

function counts(lesson: Lesson, add: Add, extra = false) {
  if (!between(lesson.words.length, WORDS_PER_LESSON)) {
    add('words', `新詞要 6–8 個，現有 ${lesson.words.length}`)
  }
  if (!between(lesson.exercises.length, EXERCISES_PER_LESSON)) {
    add('exercises', `題目要 8–12 條，現有 ${lesson.exercises.length}`)
  }
  for (const type of EXERCISE_TYPES) {
    if (extra && (type === 'dictation' || type === 'minimalPair')) continue
    if (!lesson.exercises.some((x) => x.type === type)) add('exercises', `缺少題型 ${type}`)
  }
  const task = lesson.journalistTask
  // L0–L2 是微新聞；L3 起以閱讀為主，文章較長。
  const [min, max] = extra || lesson.id < 'L3' ? [3, extra ? 7 : 5] : [5, 8]
  if (task?.kind === 'read' && !between(task.lines?.length ?? 0, [min, max])) {
    add('journalistTask.lines', `新聞要 ${min}–${max} 句`)
  }
  if (task?.kind === 'interview' && !between(task.turns?.length ?? 0, [4, 6])) {
    add('journalistTask.turns', '模擬採訪要 4–6 個來回')
  }
  if (task?.kind === 'write') {
    if (!between(task.notes?.length ?? 0, [4, 8])) add('journalistTask.notes', '筆記要 4–8 點')
    if (!between(task.model?.length ?? 0, [5, 9])) add('journalistTask.model', '範文要 5–9 句')
    if (!between(task.checklist?.length ?? 0, [4, 6])) add('journalistTask.checklist', '檢查清單要 4–6 項')
  }
  const most = lesson.id < 'L3' ? 3 : 4
  if (task && !between(task.exercises.length, [2, most])) {
    add('journalistTask.exercises', `記者任務要 2–${most} 條題目`)
  }
}

function matchesPlan(lesson: Lesson, plan: SyllabusLesson, add: Add) {
  const describe = (list: { text: string; pron?: string }[]) =>
    list.map((w) => w.pron ?? w.text).sort().join(', ')
  if (describe(lesson.words) !== describe(plan.words)) {
    add('words', `和 syllabus.json 不符，應該是：${describe(plan.words)}`)
  }
  if (describe(lesson.forms ?? []) !== describe(plan.forms ?? [])) {
    add('forms', `和 syllabus.json 不符，應該是：${describe(plan.forms ?? [])}`)
  }
  if (JSON.stringify(lesson.contrasts) !== JSON.stringify(plan.contrasts)) {
    add('contrasts', '和 syllabus.json 不符')
  }
  if (lesson.grammar.focus !== plan.focus) add('grammar.focus', `應該是「${plan.focus}」`)
  if (lesson.journalistTask?.kind !== plan.task) {
    add('journalistTask', plan.task ? `kind 應該是「${plan.task}」` : 'syllabus.json 沒有安排記者任務')
  }
}

function indonesianTexts(lesson: Lesson, all: { x: Exercise; path: string }[]) {
  return [
    ...lesson.words.map((w, i) => ({ path: `words[${i}].example.id`, text: w.example.id })),
    ...lesson.grammar.examples.map((e, i) => ({ path: `grammar.examples[${i}].id`, text: e.id })),
    ...lesson.dialogue.map((d, i) => ({ path: `dialogue[${i}].id`, text: d.id })),
    ...(lesson.journalistTask?.lines ?? []).map((l, i) => ({
      path: `journalistTask.lines[${i}].id`,
      text: l.id,
    })),
    ...(lesson.journalistTask?.model ?? []).map((l, i) => ({
      path: `journalistTask.model[${i}].id`,
      text: l.id,
    })),
    ...(lesson.journalistTask?.turns ?? []).flatMap((t, i) => [
      { path: `journalistTask.turns[${i}].ask.id`, text: t.ask.id },
      { path: `journalistTask.turns[${i}].reply.id`, text: t.reply.id },
    ]),
    ...all.flatMap(({ x, path }) =>
      taughtTexts(x).map((t) => ({ path: `${path}.${t.path}`, text: t.text })),
    ),
  ]
}

/** 每個新詞除了自己的例句，還要在對話或練習出現最少一次。 */
function unusedWords(lesson: Lesson, all: { x: Exercise }[], add: Add) {
  const texts = [
    ...lesson.dialogue.map((d) => d.id),
    ...all.flatMap(({ x }) => taughtTexts(x).map((t) => t.text)),
  ].map((t) => ` ${normalize(t)} `)
  const variants = [...(lesson.forms ?? [])].map((f) => normalize(f.text))
  lesson.words.forEach((w, i) => {
    const word = normalize(w.text)
    const wanted = [word, `${word}nya`, ...variants.filter((v) => v.endsWith(word))]
    if (!texts.some((t) => wanted.some((v) => t.includes(` ${v} `)))) {
      add(`words[${i}]`, `「${w.text}」沒有在對話或練習出現過`)
    }
  })
}

function chineseProblems(lesson: Lesson, add: Add) {
  const walk = (value: unknown, path: string, key: string) => {
    if (typeof value === 'string') {
      add(path, simplifiedProblem(value))
      if (key === 'yue') add(path, writtenChineseProblem(value))
    } else if (Array.isArray(value)) {
      value.forEach((v, i) => walk(v, `${path}[${i}]`, key))
    } else if (typeof value === 'object' && value !== null) {
      for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k, k)
    }
  }
  walk(lesson, '', '')
}

/** 讀取 words[2].pron 這類路徑；不存在回傳 undefined。 */
export function resolvePath(root: unknown, path: string): unknown {
  return path
    .split(/[.[\]]+/)
    .filter(Boolean)
    .reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], root)
}
