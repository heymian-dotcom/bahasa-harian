/** 列出全課程要有音檔的文字：words 是單詞，sentences 是句子。聽寫另有音檔，不在此列。 */
import { pathToFileURL } from 'node:url'
import { speechName } from '../../src/lib/speech.ts'
import type { Lesson } from '../../src/lib/types.ts'
import { readContent } from '../read-content.ts'

export function speechTexts(lessons: readonly Lesson[]): { words: string[]; sentences: string[] } {
  const words = new Set<string>()
  const sentences = new Set<string>()
  for (const l of lessons) {
    for (const w of l.words) {
      words.add(w.text)
      sentences.add(w.example.id)
    }
    const task = l.journalistTask
    const passages = [
      ...l.grammar.examples, ...l.dialogue, ...(task?.lines ?? []), ...(task?.model ?? []),
      ...(task?.turns ?? []).flatMap((t) => [t.ask, t.reply]),
    ]
    for (const s of passages) sentences.add(s.id)
    for (const x of [...l.exercises, ...(task?.exercises ?? [])]) {
      if (x.type === 'minimalPair') for (const o of x.options) words.add(o.text)
      else if (x.type === 'speak') sentences.add(x.text)
      else if (x.type === 'fill') sentences.add(x.listen ?? x.sentence.replace('___', x.answer))
      else if (x.type !== 'dictation') sentences.add(x.answer)
    }
  }
  return { words: [...words], sentences: [...sentences].filter((s) => !words.has(s)) }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { words, sentences } = speechTexts(Object.values(readContent().lessons) as Lesson[])
  const named = (list: string[]) => list.map((text) => [speechName(text), text])
  console.log(JSON.stringify({ words: named(words), sentences: named(sentences) }))
}
