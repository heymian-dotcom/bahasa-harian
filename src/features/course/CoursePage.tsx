import { course } from '../../data/content.ts'
import { db, type LessonRow } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { go } from '../../ui/useRoute.ts'
import { Icon } from '../../ui/Icon.tsx'

const statusOf = (row: LessonRow | undefined) =>
  row?.completedAt !== undefined ? 'done' : row && row.step > 0 ? 'started' : 'new'

const LABEL = { done: '已完成', started: '未做完', new: '' } as const

export function CoursePage() {
  const rows = useLive(() => db.lessons.toArray())
  if (!rows) return null
  const byId = new Map(rows.map((r) => [r.id, r]))
  const nextId = course
    .flatMap((l) => l.units.flatMap((u) => u.lessons))
    .find((l) => byId.get(l.id)?.completedAt === undefined)?.id

  return (
    <div className="page course">
      <h1>課程</h1>
      {course.map((level) => (
        <section key={level.id}>
          <h2 className="level">{level.title}</h2>
          {level.units.map((unit) => (
            <div key={unit.id} className="unit">
              {level.units.length > 1 && <h3>{unit.title}</h3>}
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
        </section>
      ))}
    </div>
  )
}
