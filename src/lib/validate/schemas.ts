import { anyString, arr, obj, oneOf, pair, record, str, union, type Check } from './shape.ts'

export const POS = [
  '名詞', '動詞', '形容詞', '副詞', '代詞', '疑問詞', '數詞', '量詞',
  '介詞', '連詞', '助詞', '否定詞', '稱呼', '感歎詞', '短語',
]

const TASK_KINDS = ['ask', 'read', 'interview', 'write']
const any: Check = () => []
const sentence = obj({ id: str, yue: str }, { audioFile: str })

const word = obj(
  { id: str, text: str, pos: oneOf(...POS), yue: str, en: str, example: sentence },
  {
    pron: str, informal: str, root: str, yueBridge: str, enBridge: str, trap: str, audioFile: str,
  },
)

const form = obj({ text: str, yue: str }, { pron: str })
const contrasts = arr(pair(anyString))
const base = { id: str, focus: str, type: any }
const pairOption = obj({ text: str, yue: str }, { pron: str, audioFile: str })

const exercise = union({
  minimalPair: obj({ ...base, options: arr(pairOption, 2), answer: str }),
  dictation: obj({ ...base, text: str, yue: str }, { accept: arr(str), audioFile: str }),
  order: obj({ ...base, yue: str, tokens: arr(str, 2), answer: str }, { accept: arr(str) }),
  fill: obj(
    { ...base, sentence: str, yue: str, answer: str },
    { options: arr(str, 2), accept: arr(str), listen: str },
  ),
  translate: obj({ ...base, yue: str, answer: str }, { accept: arr(str), hint: str }),
  speak: obj({ ...base, text: str, yue: str }, { audioFile: str }),
})

export const lessonShape = obj(
  {
    id: str,
    unit: str,
    title: str,
    words: arr(word, 1),
    contrasts,
    grammar: obj({
      point: str,
      explain: str,
      focus: str,
      examples: arr(obj({ id: str, yue: str, gloss: str }, { audioFile: str }), 2),
    }),
    dialogue: arr(obj({ speaker: str, id: str, yue: str }, { audioFile: str }), 2),
    exercises: arr(exercise, 1),
  },
  {
    forms: arr(form),
    journalistTask: obj(
      { kind: oneOf(...TASK_KINDS), brief: str, exercises: arr(exercise, 1) },
      {
        lines: arr(sentence, 3),
        turns: arr(obj({ cue: str, ask: sentence, reply: sentence }), 1),
        notes: arr(str, 1),
        model: arr(sentence, 1),
        checklist: arr(str, 1),
      },
    ),
    needsReview: arr(obj({ path: str, reason: str })),
  },
)

export const syllabusShape = obj({
  levels: arr(obj({ id: str, title: str }, { extra: (v) => (v === true ? [] : [{ path: 'extra', message: '只可以是 true' }]) }), 1),
  units: arr(
    obj({
      id: str,
      level: str,
      title: str,
      lessons: arr(
        obj(
          {
            id: str,
            title: str,
            grammar: str,
            focus: str,
            words: arr(obj({ text: str, yue: str }, { pron: str }), 1),
            contrasts,
          },
          { forms: arr(form), task: oneOf(...TASK_KINDS) },
        ),
        1,
      ),
    }, { after: str }),
    1,
  ),
})

export const namesShape = arr(obj({ text: str }, { pron: str }))
export const pairsShape = arr(obj({ contrast: str, a: pairOption, b: pairOption }))
export const focusShape = record(obj({ label: str, kind: oneOf('sound', 'grammar') }))
