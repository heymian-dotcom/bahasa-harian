import type { Lesson } from '../../lib/types.ts'

export type Score = { right: number; wrong: number; skipped: number }

type Props = { lesson: Lesson; score: Score; onNext: () => void }

export function LessonDone({ lesson, score, onNext }: Props) {
  const total = score.right + score.wrong
  return (
    <main className="done">
      <p className="done-word" lang="id">Selesai.</p>
      <h1>「{lesson.title}」學完了</h1>
      <p>{lesson.words.length} 個新詞由明日起會出現在複習。</p>
      {total > 0 && (
        <p>
          這次答對 {score.right}／{total} 題。
          {score.wrong > 0 && '答錯的題也會加入複習。'}
        </p>
      )}
      {score.skipped > 0 && <p>有 {score.skipped} 題因為未有語音而略過，裝好語音後可以在「課程」重做。</p>}
      <button type="button" className="button button-wide push-down" onClick={onNext}>完成</button>
    </main>
  )
}
