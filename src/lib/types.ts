/** 內容 schema。意思以 SPEC.md 第 5 節為準，加入的欄位見 docs/PLAN.md。 */

export type Sentence = { id: string; yue: string; audioFile?: string }

export type Word = {
  id: string
  text: string
  pron?: string
  pos: string
  yue: string
  en: string
  informal?: string
  root?: string
  yueBridge?: string
  enBridge?: string
  trap?: string
  audioFile?: string
  example: Sentence
}

/** 本課語法帶出的變化形：sebuah、-nya、月份。前或後有連字號的是詞綴。 */
export type Form = { text: string; pron?: string; yue: string }

/** 聽寫的逐段版本：段與段之間有停頓。pace 是原聲每秒音節數。 */
export type DictationClip = {
  slowFile: string
  pace: number
  parts: [start: number, end: number, text: string][]
}

/** 對立音。空字串表示「沒有這個音」，例如 ["h", ""]。 */
export type Contrast = [string, string]

type ExerciseBase = { id: string; focus: string }

export type PairOption = { text: string; pron?: string; yue: string; audioFile?: string }

export type MinimalPairExercise = ExerciseBase & {
  type: 'minimalPair'
  options: PairOption[]
  answer: string
}
export type DictationExercise = ExerciseBase & {
  type: 'dictation'
  text: string
  yue: string
  accept?: string[]
  audioFile?: string
}
export type OrderExercise = ExerciseBase & {
  type: 'order'
  yue: string
  tokens: string[]
  answer: string
  accept?: string[]
}
export type FillExercise = ExerciseBase & {
  type: 'fill'
  /** 用 ___ 表示空格，每句一個。 */
  sentence: string
  yue: string
  options?: string[]
  answer: string
  accept?: string[]
  /** 有的話先播這段聲音才作答。 */
  listen?: string
}
export type TranslateExercise = ExerciseBase & {
  type: 'translate'
  yue: string
  answer: string
  accept?: string[]
  hint?: string
}
export type SpeakExercise = ExerciseBase & {
  type: 'speak'
  text: string
  yue: string
  audioFile?: string
}

export type Exercise =
  | MinimalPairExercise
  | DictationExercise
  | OrderExercise
  | FillExercise
  | TranslateExercise
  | SpeakExercise

export type ExerciseType = Exercise['type']

/** 模擬採訪的一個來回：按 cue 自己開口問，再看示範問法，聽受訪者回答。 */
export type InterviewTurn = { cue: string; ask: Sentence; reply: Sentence }

export type JournalistTask = {
  kind: 'ask' | 'read' | 'interview' | 'write'
  brief: string
  /** interview：4–6 個來回。 */
  turns?: InterviewTurn[]
  /** write：寫稿用的筆記（書面中文）、範文和自我檢查清單。不評分。 */
  notes?: string[]
  model?: Sentence[]
  checklist?: string[]
  /** read：3–5 句原創微新聞。 */
  lines?: Sentence[]
  /** ask：用已學的詞寫採訪問題；read：讀後練習。 */
  exercises: Exercise[]
}

export type Grammar = {
  point: string
  explain: string
  focus: string
  examples: (Sentence & { gloss: string })[]
}

export type Lesson = {
  id: string
  unit: string
  title: string
  words: Word[]
  forms?: Form[]
  contrasts: Contrast[]
  grammar: Grammar
  dialogue: { speaker: string; id: string; yue: string; audioFile?: string }[]
  exercises: Exercise[]
  journalistTask?: JournalistTask
  needsReview?: { path: string; reason: string }[]
}

export type SyllabusWord = { text: string; pron?: string; yue: string }

export type SyllabusLesson = {
  id: string
  title: string
  grammar: string
  /** 語法點在 focus.json 的代號 */
  focus: string
  words: SyllabusWord[]
  forms?: Form[]
  contrasts: Contrast[]
  task?: JournalistTask['kind']
}

export type SyllabusUnit = {
  id: string
  level: string
  title: string
  /** 專題：學完哪一課才夠詞彙做。 */
  after?: string
  lessons: SyllabusLesson[]
}

export type Syllabus = {
  levels: { id: string; title: string; extra?: boolean }[]
  units: SyllabusUnit[]
}

export type NameEntry = { text: string; pron?: string }

export type PairEntry = { contrast: string; a: PairOption; b: PairOption }

export type FocusMap = Record<string, { label: string; kind: 'sound' | 'grammar' }>
