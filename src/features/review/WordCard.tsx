import { useEffect, useState } from 'react'
import type { Recall } from '../../lib/srs.ts'
import type { Word } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { WordDetail } from '../../ui/WordDetail.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'
import { Lookalikes } from '../words/Lookalikes.tsx'

type Props = {
  word: Word
  indonesianFirst: boolean
  /** 背單詞時，翻開後列出相似詞。 */
  compare?: boolean
  onRate: (recall: Recall) => void
}

const RATINGS: [Recall, string][] = [
  ['forgot', '忘記了'],
  ['hard', '有點難'],
  ['good', '記得'],
]

/** 詞卡：先自己想，翻開後自評。兩個方向輪流出。 */
export function WordCard({ word, indonesianFirst, compare, onRate }: Props) {
  const [open, setOpen] = useState(false)
  const { play } = useAudio()
  const audible = indonesianFirst || open
  useEffect(() => {
    if (audible) void play({ text: word.text, audioFile: word.audioFile })
  }, [audible, word, play])

  return (
    <>
      <p className="instruction">{indonesianFirst ? '這個詞是甚麼意思？' : '印尼語怎樣說？'}</p>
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
      {open ? (
        <>
          {compare && <Lookalikes word={word} />}
          <WordDetail word={word} />
          <div className="ratings push-down">
            {RATINGS.map(([recall, label]) => (
              <button
                key={recall}
                type="button"
                className={`button rating rating-${recall}`}
                onClick={() => onRate(recall)}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <button type="button" className="button button-wide push-down" onClick={() => setOpen(true)}>
          看答案
        </button>
      )}
    </>
  )
}
