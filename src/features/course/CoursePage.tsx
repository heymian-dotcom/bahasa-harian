import type { ReactNode } from 'react'
import { extraCourse, lessonById, mainCourse, type CourseLevel } from '../../data/content.ts'
import { db, type LessonRow } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { go } from '../../ui/useRoute.ts'
import { Icon } from '../../ui/Icon.tsx'

const statusOf = (row: LessonRow | undefined) =>
  row?.completedAt !== undefined ? 'done' : row && row.step > 0 ? 'started' : 'new'

const LABEL = { done: '已完成', started: '未做完', new: '' } as const

/** 每日課程：L0 至 L4。 */
export function CoursePage() {
  return (
    <CourseList title="課程" levels={mainCourse} suggestNext>
      <button type="button" className="extra-link" onClick={() => go('extra')}>
        <span>專題加強</span><Icon name="next" />
      </button>
    </CourseList>
  )
}

/** 專題：次序自由，只提示學完哪一課才夠詞彙。 */
export function ExtraPage() {
  return (
    <CourseList title="專題加強" levels={extraCourse}>
      <p className="hint">專題不會排進每日課程，也不影響正課進度。新詞會加入複習。</p>
    </CourseList>
  )
}

type Props = { title: string; levels: CourseLevel[]; suggestNext?: boolean; children: ReactNode }

function CourseList({ title, levels, suggestNext = false, children }: Props) {
  const rows = useLive(() => db.lessons.toArray())
  if (!rows) return null
  const byId = new Map(rows.map((r) => [r.id, r]))
  const isDone = (id: string) => byId.get(id)?.completedAt !== undefined
  const nextId = suggestNext
    ? levels.flatMap((l) => l.units.flatMap((u) => u.lessons)).find((l) => !isDone(l.id))?.id
    : undefined

  // 只展開正在學的一級，其餘收起。
  const current = levels.find((l) => l.units.some((u) => u.lessons.some((x) => x.id === nextId)))

  return (
    <div className="page course">
      <h1>{title}</h1>
      {children}
      {levels.map((level) => (
        <Level key={level.id} level={level} open={level.extra || level === current} isDone={isDone}>
          {level.units.map((unit) => (
            <div key={unit.id} className="unit">
              {(level.extra || level.units.length > 1) && <h3>{unit.title}</h3>}
              {unit.after && !isDone(unit.after) && (
                <p className="hint">建議先學完「{lessonById(unit.after)?.title}」（{unit.after}）。</p>
              )}
              <ul>
                {unit.lessons.map((lesson) => {
                  const status = statusOf(byId.get(lesson.id))
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        className={`lesson-row is-${status}${lesson.id === nextId ? ' is-next' : ''}`}
                        onClick={() => go(`lesson/${lesson.id}`)}
                      >
                        <span className="lesson-title">{lesson.title}</span>
                        <span className="lesson-point">{lesson.grammar.point}</span>
                        <span className="lesson-status">
                          {status === 'done' ? <Icon name="check" /> : lesson.id === nextId && status === 'new' ? '下一課' : LABEL[status]}
                          {status === 'done' && <span className="sr-only">已完成</span>}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </Level>
      ))}
    </div>
  )
}

type LevelProps = { level: CourseLevel; open: boolean; isDone: (id: string) => boolean; children: ReactNode }

function Level({ level, open, isDone, children }: LevelProps) {
  if (level.extra) return <section>{children}</section>
  const all = level.units.flatMap((u) => u.lessons)
  return (
    <details className="level" open={open}>
      <summary>
        <h2>{level.title}</h2>
        <span>{all.filter((l) => isDone(l.id)).length}／{all.length}</span>
      </summary>
      {children}
    </details>
  )
}
