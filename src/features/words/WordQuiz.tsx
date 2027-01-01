import { useEffect, useMemo, useRef, useState } from 'react'
import { knownWords } from '../../data/content.ts'
import { firstLetters } from '../../lib/dictation.ts'
import { choicesFor, sameMeaning, type Outcome } from '../../lib/drill.ts'
import { gradeTyped } from '../../lib/grade.ts'
import { normalize } from '../../lib/text.ts'
import type { Word } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { WordDetail } from '../../ui/WordDetail.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { TypedAnswer } from '../exercises/TypedAnswer.tsx'
import { allWords, similarTo } from './deck.ts'
import { Lookalikes, MarkedWord } from './Lookalikes.tsx'

type Props = { word: Word; spell: boolean; indonesianFirst: boolean; onDone: (outcome: Outcome) => void }
type Answer = { outcome: Outcome; given: string; other?: Word }

const TITLES: Record<Outcome, string> = { right: '答對了', hard: '差少少', wrong: '未答對，等一下再問你' }

/** 選擇和串字。答完顯示詳情和相似詞。 */
export function WordQuiz({ word, spell, indonesianFirst, onDone }: Props) {
  const [answer, setAnswer] = useState<Answer>()
  const { play } = useAudio()
  const next = useRef<HTMLButtonElement>(null)
  const showWord = !spell && indonesianFirst
  const audible = showWord || answer !== undefined
  useEffect(() => {
    if (audible) void play({ text: word.text, audioFile: word.audioFile })
  }, [audible, word, play])
  useEffect(() => {
    if (answer) next.current?.focus({ preventScroll: true })
  }, [answer])

  const typed = (value: string) => {
    const { verdict, given } = gradeTyped(value, [word.text], [], knownWords)
    const outcome = verdict === 'correct' ? 'right' : verdict === 'almost' ? 'hard' : 'wrong'
    setAnswer({ outcome, given, other: allWords.find((w) => w.id !== word.id && normalize(w.text) === given) })
  }
  const choose = (w: Word) =>
    setAnswer(w.id === word.id ? { outcome: 'right', given: w.text } : { outcome: 'wrong', given: w.text, other: w })

  return (
    <div className="exercise">
      <p className="instruction">{showWord ? '這個詞是甚麼意思？' : spell ? '串出印尼語' : '印尼語是哪個？'}</p>
      <div className="word-hero">
        {audible ? (
          <>
            <Indo text={word.text} pron={word.pron} size="hero" />
            <SpeakButtons text={word.text} audioFile={word.audioFile} size="large" />
          </>
        ) : (
          <p className="prompt prompt-large">
            {word.yue}
            <span className="meaning-en" lang="en">{word.en}</span>
          </p>
        )}
      </div>
      {!answer && (spell
        ? <Spell word={word} onSubmit={typed} onSkip={() => setAnswer({ outcome: 'wrong', given: '' })} />
        : <Choices word={word} meanings={indonesianFirst} onPick={choose} />)}
      {answer && (
        <>
          <Result word={word} answer={answer} />
          <WordDetail word={word}><Lookalikes word={word} first={answer.other?.id} /></WordDetail>
          <button ref={next} type="button" className="button button-wide push-down" onClick={() => onDone(answer.outcome)}>
            繼續
          </button>
        </>
      )}
    </div>
  )
}

function Result({ word, answer: { outcome, given, other } }: { word: Word; answer: Answer }) {
  const tone = outcome === 'right' ? 'correct' : outcome === 'hard' ? 'almost' : 'wrong'
  return (
    <div className={`feedback feedback-${tone}`} role="status">
      <p className="feedback-title">{TITLES[outcome]}</p>
      {outcome !== 'right' && given && (
        <p>
          你答的是 <MarkedWord text={given} other={normalize(word.text)} />
          {other && `，意思是「${other.yue}」`}。
        </p>
      )}
    </div>
  )
}

function Choices({ word, meanings, onPick }: { word: Word; meanings: boolean; onPick: (w: Word) => void }) {
  const options = useMemo(() => choicesFor(word, similarTo(word), allWords), [word])
  return (
    <div className="choices">
      {options.map((w) => (
        <button key={w.id} type="button" className="choice" onClick={() => onPick(w)}>
          {meanings ? w.yue : <span className="choice-short" lang="id">{w.text}</span>}
        </button>
      ))}
    </div>
  )
}

function Spell({ word, onSubmit, onSkip }: { word: Word; onSubmit: (v: string) => void; onSkip: () => void }) {
  // 有同義詞就先給第一個字母，否則答了同義詞也會當錯。
  const ambiguous = useMemo(() => allWords.some((w) => w.id !== word.id && sameMeaning(w, word)), [word])
  const [hint, setHint] = useState(ambiguous)
  return (
    <>
      {hint && <p className="first-letters" lang="id">{firstLetters(word.text)}</p>}
      <TypedAnswer label="輸入印尼語" locked={false} onSubmit={onSubmit} />
      <div className="dictation-help">
        {!hint && <button type="button" className="text-button" onClick={() => setHint(true)}>提示第一個字母</button>}
        <button type="button" className="text-button" onClick={onSkip}>想不起，看答案</button>
      </div>
    </>
  )
}
