import type { Exercise, Lesson, Word } from './types.ts'

export type Step =
  | { kind: 'word'; word: Word; index: number }
  | { kind: 'grammar' }
  | { kind: 'dialogue' }
  | { kind: 'exercise'; exercise: Exercise }
  | { kind: 'task' }

/** 一課的固定次序：新詞 → 語法 → 對話 → 練習 → 記者任務。 */
export function lessonSteps(lesson: Lesson): Step[] {
  const task = lesson.journalistTask
  return [
    ...lesson.words.map((word, index): Step => ({ kind: 'word', word, index })),
    { kind: 'grammar' },
    { kind: 'dialogue' },
    ...lesson.exercises.map((exercise): Step => ({ kind: 'exercise', exercise })),
    ...(task ? [{ kind: 'task' } satisfies Step] : []),
    ...(task?.exercises ?? []).map((exercise): Step => ({ kind: 'exercise', exercise })),
  ]
}
