import { knownWords } from '../../data/content.ts'
import { gradeTyped } from '../../lib/grade.ts'
import type { FillExercise } from '../../lib/types.ts'
import { TypedAnswer } from './TypedAnswer.tsx'
import type { ViewProps } from './types.ts'

export function Fill({ exercise, contrasts, result, onAnswer }: ViewProps<FillExercise>) {
  const { sentence, yue, options, answer, accept = [] } = exercise
  const [before = '', after = ''] = sentence.split('___')

  // 選項可能只差 ê / é，所以用原文比較，不經正規化。
  const choose = (option: string) =>
    onAnswer({ verdict: option === answer ? 'correct' : 'wrong', expected: answer, given: option })

  return (
    <>
      <p className="prompt">{yue}</p>
      <p className="fill-sentence" lang="id">
        {before}
        <span className={`blank${result ? ' is-filled' : ''}`}>{result ? answer : ' '}</span>
        {after}
      </p>
      {options ? (
        <div className="choices">
          {options.map((o) => {
            const mark = !result ? '' : o === answer ? ' is-right' : result.given === o ? ' is-wrong' : ''
            return (
              <button
                key={o}
                type="button"
                lang="id"
                className={`choice choice-short${mark}`}
                disabled={Boolean(result)}
                onClick={() => choose(o)}
              >
                {o}
              </button>
            )
          })}
        </div>
      ) : (
        <TypedAnswer
          label="填上空格的詞"
          locked={Boolean(result)}
          onSubmit={(v) => onAnswer(gradeTyped(v, [answer, ...accept], contrasts, knownWords))}
        />
      )}
    </>
  )
}
