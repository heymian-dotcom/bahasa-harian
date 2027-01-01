import type { ReactNode } from 'react'
import type { Word } from '../lib/types.ts'
import { SpeakButtons } from '../features/audio/SpeakButtons.tsx'
import { Indo } from './Indo.tsx'

const notes = (w: Word): [string, string | undefined, boolean?][] => [
  ['粵語橋', w.yueBridge],
  ['英文橋', w.enBridge],
  ['留意', w.trap],
  ['詞根', w.root, true],
  ['口語', w.informal, true],
]

/** 意思、例句和提示；新詞、複習卡背面、查閱共用。children 放在意思之後，例如相似詞。 */
export function WordDetail({ word, children }: { word: Word; children?: ReactNode }) {
  return (
    <>
      <p className="meaning">
        <span>{word.yue}</span>
        <span className="meaning-en"><span lang="en">{word.en}</span>・{word.pos}</span>
      </p>
      {children}
      <div className="example">
        <Indo text={word.example.id} />
        <SpeakButtons text={word.example.id} audioFile={word.example.audioFile} />
        <p className="translation">{word.example.yue}</p>
      </div>
      <dl className="notes">
        {notes(word).map(
          ([label, text, indonesian]) =>
            text && (
              <div key={label}>
                <dt>{label}</dt>
                <dd lang={indonesian ? 'id' : undefined}>{text}</dd>
              </div>
            ),
        )}
      </dl>
    </>
  )
}
