/** 讀入 content/。加新單元只需加 JSON，這裏不用改。 */
import type { DictationClip, Exercise, FocusMap, Lesson, NameEntry, Syllabus, Word } from '../lib/types.ts'
import { addLessonEntries, emptyLexicon } from '../lib/lexicon.ts'
import { normalize } from '../lib/text.ts'
import syllabusJson from '../../content/syllabus.json'
import namesJson from '../../content/names.json'
import focusJson from '../../content/focus.json'
import timingJson from '../../content/dictation-slow/timing.json'

const files = import.meta.glob<Lesson>(['../../content/L*/*.json', '../../content/X/*.json'], { eager: true, import: 'default' })
// Vite 只把音檔網址放進程式，音檔本身由 service worker 快取。
const dictationFiles = import.meta.glob<string>('../../content/dictation/*.mp3', {
  eager: true, query: '?url', import: 'default',
})
const slowFiles = import.meta.glob<string>('../../content/dictation-slow/*.mp3', {
  eager: true, query: '?url', import: 'default',
})
const byId = new Map(Object.values(files).map((l) => [l.id, l]))
const syllabus = syllabusJson as unknown as Syllabus

export type CourseUnit = { id: string; title: string; after?: string; lessons: Lesson[] }
export type CourseLevel = { id: string; title: string; extra?: boolean; units: CourseUnit[] }

/** 課程次序由 syllabus.json 決定；未寫好的課不會出現。 */
export const course: CourseLevel[] = syllabus.levels
  .map((level) => ({
    ...level,
    units: syllabus.units
      .filter((u) => u.level === level.id)
      .map((u) => ({
        id: u.id,
        title: u.title,
        after: u.after,
        lessons: u.lessons.flatMap((l) => byId.get(l.id) ?? []),
      }))
      .filter((u) => u.lessons.length > 0),
  }))
  .filter((level) => level.units.length > 0)

const lessonsOf = (levels: CourseLevel[]) => levels.flatMap((l) => l.units.flatMap((u) => u.lessons))

/** 每日課程，由 L0 排到 L4。 */
export const mainCourse = course.filter((l) => !l.extra)
/** 專題：自己揀來學，不會排進每日課程。 */
export const extraCourse = course.filter((l) => l.extra)
export const mainLessons = lessonsOf(mainCourse)
export const lessons: Lesson[] = lessonsOf(course)

export const lessonById = (id: string): Lesson | undefined => byId.get(id)

export const focusLabel = (id: string): string => (focusJson as FocusMap)[id]?.label ?? id

/** 全課程的詞庫，用來推出句子的標音。 */
export const lexicon = emptyLexicon(namesJson as NameEntry[])
for (const lesson of lessons) addLessonEntries(lexicon, lesson)

/** 判分時用來分辨「串錯」和「打成另一個詞」。專題的詞不算，免得口語寫法影響正課判分。 */
export const knownWords: ReadonlySet<string> = new Set(
  mainLessons.flatMap((l) => l.words.flatMap((w) => normalize(w.text).split(' '))),
)

const words = new Map<string, { word: Word; lesson: Lesson }>()
const exercises = new Map<string, { exercise: Exercise; lesson: Lesson }>()
for (const lesson of lessons) {
  for (const word of lesson.words) words.set(word.id, { word, lesson })
  const all = [...lesson.exercises, ...(lesson.journalistTask?.exercises ?? [])]
  for (const exercise of all) {
    if (exercise.type === 'dictation') {
      exercise.audioFile ??= dictationFiles[`../../content/dictation/${exercise.id}.mp3`]
    }
    exercises.set(exercise.id, { exercise, lesson })
  }
}

/** 聽寫的逐段音檔、每段時間和原聲語速，由 docs/PLAN.md 記錄的方法產生。 */
const timing = timingJson as unknown as Record<string, Omit<DictationClip, 'slowFile'>>
export const clipOf = (id: string): DictationClip | undefined => {
  const entry = timing[id]
  const slowFile = slowFiles[`../../content/dictation-slow/${id}.mp3`]
  return entry && slowFile ? { ...entry, slowFile } : undefined
}

export const wordById = (id: string) => words.get(id)
export const exerciseById = (id: string) => exercises.get(id)

/** 由「最弱」連回課文：在已學的課裏，先找專門教這一點的，再找有練到的。 */
export const lessonForFocus = (focus: string, learned: ReadonlySet<string>): Lesson | undefined => {
  const pool = lessons.filter((l) => learned.has(l.id))
  return (
    pool.find((l) => l.grammar.focus === focus) ??
    pool.find((l) => l.exercises.some((x) => x.focus === focus))
  )
}
