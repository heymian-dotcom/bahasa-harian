import type { Lesson } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { Prose } from '../../ui/Prose.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'

/** 語法點；查閱頁也用同一個畫面。 */
export function GrammarStep({ lesson }: { lesson: Lesson }) {
  const { grammar, forms = [] } = lesson
  return (
    <article className="grammar">
      <h2>{grammar.point}</h2>
      <Prose text={grammar.explain} />
      {forms.length > 0 && (
        <ul className="forms">
          {forms.map((f) => (
            <li key={f.text}>
              <Indo text={f.text} pron={f.pron} />
              <span>{f.yue}</span>
            </li>
          ))}
        </ul>
      )}
      <ul className="examples">
        {grammar.examples.map((e) => (
          <li key={e.id}>
            <Indo text={e.id} />
            <SpeakButtons text={e.id} audioFile={e.audioFile} />
            <p className="gloss">{e.gloss}</p>
            <p className="translation">{e.yue}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}
