import { useEffect } from 'react'
import type { Word } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { WordDetail } from '../../ui/WordDetail.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'

type Props = { word: Word; index: number; total: number }

export function WordStep({ word, index, total }: Props) {
  const { play } = useAudio()
  useEffect(() => void play({ text: word.text, audioFile: word.audioFile }), [word, play])
  return (
    <article className="word-step">
      <p className="instruction">新詞 {index + 1}／{total}</p>
      <div className="word-hero">
        <Indo text={word.text} pron={word.pron} size="hero" />
        <SpeakButtons text={word.text} audioFile={word.audioFile} size="large" />
      </div>
      <WordDetail word={word} />
    </article>
  )
}
