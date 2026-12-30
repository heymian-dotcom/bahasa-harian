import { useEffect, useState } from 'react'
import { lessons } from '../../data/content.ts'
import { Player } from '../../ui/Player.tsx'
import { go } from '../../ui/useRoute.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { ExerciseCard } from './ExerciseCard.tsx'

const prompts = lessons.flatMap((lesson) =>
  [...lesson.exercises, ...(lesson.journalistTask?.exercises ?? [])].flatMap((exercise) =>
    exercise.type === 'dictation' ? [{ lesson, exercise }] : [],
  ),
)

// 自選練習只記低自己的位置，不改動正課和複習排程。
const POSITION = 'dictation.practice'

function initialIndex() {
  try {
    const id = localStorage.getItem(POSITION)
    return Math.max(0, prompts.findIndex((p) => p.exercise.id === id))
  } catch {
    return 0
  }
}

export function DictationPractice() {
  const [index, setIndex] = useState(initialIndex)
  const { stop } = useAudio()
  const prompt = prompts[index]
  useEffect(() => {
    scrollTo(0, 0)
    try {
      if (prompt) localStorage.setItem(POSITION, prompt.exercise.id)
    } catch { /* 私密瀏覽仍可練習 */ }
    return stop
  }, [prompt, stop])

  const exit = () => go('')
  if (!prompt) {
    return (
      <main className="page">
        <h1>聽寫練習完成</h1>
        <button type="button" className="button button-wide" onClick={() => setIndex(0)}>由第一題開始</button>
        <button type="button" className="text-button" onClick={exit}>返回今日</button>
      </main>
    )
  }
  return (
    <Player progress={(index + 1) / prompts.length} onClose={exit}
      onBack={index ? () => setIndex(index - 1) : undefined}>
      <div className="practice-heading">
        <h1>聽寫練習</h1>
        <span className="hint">第 {index + 1}／{prompts.length} 題</span>
      </div>
      <select className="practice-select" aria-label="選擇聽寫題目" value={index}
        onChange={(e) => setIndex(Number(e.target.value))}>
        {prompts.map(({ lesson, exercise }, i) => (
          <option key={exercise.id} value={i}>{i + 1} · {lesson.id}　{lesson.title}</option>
        ))}
      </select>
      <ExerciseCard key={prompt.exercise.id} {...prompt} practice
        onNext={() => setIndex(index + 1)} />
    </Player>
  )
}
