import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import type { RawContent } from '../src/lib/validate/course.ts'

export const CONTENT_DIR = join(import.meta.dirname, '..', 'content')

const SHARED = ['syllabus', 'names', 'pairs', 'focus'] as const

/** 讀入 content/；JSON 壞了就把檔名和原因一起丟出。 */
export function readContent(): RawContent {
  const files = readdirSync(CONTENT_DIR, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('.json'))
    .sort()
  const read = (file: string): unknown => {
    try {
      return JSON.parse(readFileSync(join(CONTENT_DIR, file), 'utf8'))
    } catch (e) {
      throw new Error(`${relative('.', join(CONTENT_DIR, file))}: ${(e as Error).message}`)
    }
  }
  const shared = Object.fromEntries(SHARED.map((k) => [k, read(`${k}.json`)]))
  const lessons = files.filter((f) => !SHARED.includes(f.replace('.json', '') as never))
  return {
    ...(shared as Omit<RawContent, 'lessons'>),
    lessons: Object.fromEntries(lessons.map((f) => [f, read(f)])),
  }
}
