import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { exerciseById, wordById } from '../../data/content.ts'
import { reviewExercise, reviewWord } from '../../data/store.ts'
import type { Verdict } from '../../lib/grade.ts'
import { showsIndonesianFirst, type Recall, type StoredCard } from '../../lib/srs.ts'
import type { Exercise } from '../../lib/types.ts'
import { Player } from '../../ui/Player.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { ExerciseCard } from '../exercises/ExerciseCard.tsx'
import { saveWordResult } from '../words/deck.ts'
import { WordCard } from './WordCard.tsx'

type Item = { card: StoredCard; repeat: boolean }
type Props = { cards: StoredCard[]; onExit: () => void; onDone: () => void }

/** 複習到期卡。答錯的排到最後重問，直到答對；但只有第一次計入排程。 */
export function ReviewSession({ cards, onExit, onDone }: Props) {
  const [queue, setQueue] = useState<Item[]>(() => cards.map((card) => ({ card, repeat: false })))
  const [index, setIndex] = useState(0)
  const { stop } = useAudio()
  const item = queue[index]

  useEffect(() => {
    scrollTo(0, 0)
    return stop
  }, [index, stop])
  useEffect(() => {
    if (!item) onDone()
  }, [item, onDone])
  if (!item) return null

  const { card, repeat } = item
  const advance = (again: boolean) => {
    if (again) setQueue((q) => [...q, { card, repeat: true }])
    setIndex((i) => i + 1)
  }
  const rateWord = (recall: Recall) => {
    if (!repeat) {
      void reviewWord(card, recall)
      // 每日複習忘記的詞，也會出現在「背單詞」的「常錯」。
      void saveWordResult(card.ref, recall === 'good' ? 'right' : recall === 'hard' ? 'hard' : 'wrong')
    }
    advance(recall === 'forgot')
  }
  const rateExercise = (exercise: Exercise, verdict: Verdict) => {
    if (!repeat) void reviewExercise(card, exercise, verdict)
  }

  const word = card.kind === 'word' ? wordById(card.ref)?.word : undefined
  const found = card.kind === 'exercise' ? exerciseById(card.ref) : undefined
  return (
    <Player progress={index / queue.length} onClose={onExit}>
      {word && <WordCard key={index} word={word} indonesianFirst={showsIndonesianFirst(card)} onRate={rateWord} />}
      {found && (
        <Reshuffled key={index} exercise={found.exercise}>
          {(exercise) => (
            <ExerciseCard
              exercise={exercise}
              lesson={found.lesson}
              onAnswered={(v) => rateExercise(found.exercise, v)}
              onNext={(outcome) => advance(outcome === 'wrong')}
            />
          )}
        </Reshuffled>
      )}
      {!word && !found && (
        <>
          <p>這張卡的內容已更新，不用再複習。</p>
          <button type="button" className="button button-wide push-down" onClick={() => advance(false)}>繼續</button>
        </>
      )}
    </Player>
  )
}

/** 聽辨題每次隨機抽一個來播，免得靠記答案。 */
function Reshuffled({
  exercise,
  children,
}: {
  exercise: Exercise
  children: (x: Exercise) => ReactNode
}) {
  const picked = useMemo(() => {
    if (exercise.type !== 'minimalPair') return exercise
    const option = exercise.options[Math.floor(Math.random() * exercise.options.length)]
    return option ? { ...exercise, answer: option.text } : exercise
  }, [exercise])
  return children(picked)
}
