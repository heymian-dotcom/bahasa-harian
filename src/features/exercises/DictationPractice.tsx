import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { meaningOptions } from '../../lib/dictation.ts'
import { useLive } from '../../data/useLive.ts'
import { Player } from '../../ui/Player.tsx'
import { Setup } from '../../ui/Setup.tsx'
import { go } from '../../ui/useRoute.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { ExerciseCard } from './ExerciseCard.tsx'
import { ListenQuiz } from './ListenQuiz.tsx'
import {
  loadPosition, loadSettings, loadStats, MODES, promptsIn, savePosition, saveResult, saveSettings, SCOPES,
  type Prompt, type Settings,
} from './practice.ts'

const exit = () => go('')

/** 自選聽寫：不改動正課和複習排程。 */
export function DictationPractice() {
  const [settings, setSettings] = useState(loadSettings)
  // 題目清單在轉範圍時定好。做對了的題不會即時消失，位置才不會跳。
  const [list, setList] = useState<Prompt[]>()
  const [index, setIndex] = useState(0)
  const { stop } = useAudio()
  const { mode, scope } = settings

  useEffect(() => {
    let stale = false
    void promptsIn(scope).then((found) => {
      if (stale) return
      setList(found)
      setIndex(loadPosition(scope, found))
    })
    return () => { stale = true }
  }, [scope])

  const prompt = list?.[index]
  useEffect(() => {
    scrollTo(0, 0)
    if (prompt) savePosition(scope, prompt.exercise.id)
    return stop
  }, [prompt, scope, stop])

  const change = (next: Partial<Settings>) => {
    const merged = { ...settings, ...next }
    saveSettings(merged)
    setSettings(merged)
    if (merged.scope !== scope) setList(undefined)
  }
  if (!list) return null

  return (
    <Player progress={list.length ? Math.min(1, (index + 1) / list.length) : 0} onClose={exit}
      onBack={index && prompt ? () => setIndex(index - 1) : undefined}>
      <Controls settings={settings} onChange={change}>
        {prompt && <Picker list={list} index={index} onPick={setIndex} />}
      </Controls>
      {prompt ? (
        <Card key={`${mode}:${prompt.exercise.id}`} list={list} index={index} mode={mode} onNext={() => setIndex(index + 1)} />
      ) : (
        <Finished settings={settings} empty={list.length === 0} onRestart={() => setIndex(0)} onChange={change} />
      )}
    </Player>
  )
}

function Card({ list, index, mode, onNext }: { list: Prompt[]; index: number; mode: Settings['mode']; onNext: () => void }) {
  const { lesson, exercise } = list[index] as Prompt
  const meanings = useMemo(() => meaningOptions(list.map((p) => p.exercise), index), [list, index])
  // 改過一次才對，記作「差少少」，不會列入「做錯的」。
  const record = (verdict: 'correct' | 'almost' | 'wrong', retried = false) =>
    void saveResult(exercise.id, retried && verdict === 'correct' ? 'almost' : verdict)
  if (mode === 'full' || (mode === 'meaning' && meanings.length < 2)) {
    return <ExerciseCard exercise={exercise} lesson={lesson} practice onAnswered={record} onNext={onNext} />
  }
  return (
    <ListenQuiz exercise={exercise} lesson={lesson} meanings={mode === 'meaning' ? meanings : undefined}
      onAnswered={(r) => record(r.verdict)} onNext={onNext} />
  )
}

type ControlProps = { settings: Settings; onChange: (next: Partial<Settings>) => void }

const labelOf = (list: readonly (readonly [string, string])[], value: string) => list.find(([v]) => v === value)?.[1]

function Controls({ settings, onChange, children }: ControlProps & { children: ReactNode }) {
  return (
    <Setup title="聽寫" current={`${labelOf(MODES, settings.mode)}・${labelOf(SCOPES, settings.scope)}`}>
      <div className="segmented segmented-wide" role="group" aria-label="練習方式">
        {MODES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={settings.mode === value} onClick={() => onChange({ mode: value })}>
            {label}
          </button>
        ))}
      </div>
      <div className="segmented segmented-wide" role="group" aria-label="題目範圍">
        {SCOPES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={settings.scope === value} onClick={() => onChange({ scope: value })}>
            {label}
          </button>
        ))}
      </div>
      {children}
    </Setup>
  )
}

const DONE = ['✓ ', '✓ ', '✗ '] as const

function Picker({ list, index, onPick }: { list: Prompt[]; index: number; onPick: (i: number) => void }) {
  const stats = useLive(loadStats) ?? {}
  return (
    <select className="practice-select" aria-label="選擇聽寫題目" value={index} onChange={(e) => onPick(Number(e.target.value))}>
      {list.map(({ lesson, exercise }, i) => {
        const last = stats[exercise.id]?.[1]
        return (
          <option key={exercise.id} value={i}>
            {last === undefined ? '' : DONE[last]}{i + 1}／{list.length} · {lesson.id}　{lesson.title}
          </option>
        )
      })}
    </select>
  )
}

function Finished({ settings, empty, onRestart, onChange }: ControlProps & { empty: boolean; onRestart: () => void }) {
  const message = !empty ? '這個範圍做完了。'
    : settings.scope === 'retry' ? '暫時沒有做錯的題。'
    : '學完第一課之後，這裏會列出學過的課的聽寫題。'
  return (
    <div className="exercise">
      <p role="status">{message}</p>
      {!empty && <button type="button" className="button button-wide" onClick={onRestart}>由第一題開始</button>}
      {settings.scope !== 'all' && (
        <button type="button" className="button button-wide button-quiet" onClick={() => onChange({ scope: 'all' })}>做全部題目</button>
      )}
      <button type="button" className="text-button" onClick={exit}>返回今日</button>
    </div>
  )
}
