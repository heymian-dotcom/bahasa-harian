import { useEffect, useState } from 'react'
import { wordById } from '../../data/content.ts'
import { useLive } from '../../data/useLive.ts'
import { afterAnswer, STREAK_TO_CLEAR, type Outcome, type Turn } from '../../lib/drill.ts'
import { Player } from '../../ui/Player.tsx'
import { Setup } from '../../ui/Setup.tsx'
import { go } from '../../ui/useRoute.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { WordCard } from '../review/WordCard.tsx'
import {
  countWeak, labelOf, loadRound, loadSettings, MODES, saveSettings, saveWordResult, SCOPES, type Round, type Settings,
} from './deck.ts'
import { WordQuiz } from './WordQuiz.tsx'

const exit = () => go('')
const OUTCOMES = { good: 'right', hard: 'hard', forgot: 'wrong' } as const

/** 背單詞：每輪 10 個詞，答錯的隔幾張再問。不改動正課和複習排程。 */
export function WordDrill({ start }: { start: string }) {
  const [settings, setSettings] = useState(() => loadSettings(start))
  const [round, setRound] = useState<Round & { key: number }>()
  const [queue, setQueue] = useState<Turn[]>([])
  const [answered, setAnswered] = useState(0)
  const [missed, setMissed] = useState<string[]>([])
  const [roundNo, setRoundNo] = useState(0)
  const { stop } = useAudio()
  const { mode, scope } = settings

  useEffect(() => {
    let stale = false
    void loadRound(scope).then((found) => {
      if (stale) return
      setRound({ ...found, key: roundNo })
      setQueue(found.ids.map((id) => ({ id, left: 1, repeat: false })))
      setAnswered(0)
      setMissed([])
    })
    return () => { stale = true }
  }, [scope, roundNo])
  useEffect(() => {
    scrollTo(0, 0)
    return stop
  }, [answered, mode, round, stop])

  const change = (next: Partial<Settings>) => {
    const merged = { ...settings, ...next }
    saveSettings(merged)
    setSettings(merged)
    if (merged.scope !== scope) setRound(undefined)
  }
  const turn = queue[0]
  const word = turn && wordById(turn.id)?.word
  const answer = (outcome: Outcome) => {
    if (!turn) return
    // 每輪只計第一次，免得剛看完答案就當記得。
    if (!turn.repeat) void saveWordResult(turn.id, outcome)
    if (outcome === 'wrong' && !missed.includes(turn.id)) setMissed([...missed, turn.id])
    setQueue(afterAnswer(queue, outcome))
    setAnswered(answered + 1)
  }

  const total = round?.ids.length ?? 0
  const indonesianFirst = ((round?.tries[turn?.id ?? ''] ?? 0) + (turn?.repeat ? turn.left : 0)) % 2 === 0
  const key = `${round?.key}:${scope}:${mode}:${answered}`
  return (
    <Player progress={total ? 1 - queue.length / total : 0} onClose={exit}>
      <Controls settings={settings} onChange={change} />
      {round && word && (mode === 'card' ? (
        <WordCard key={key} word={word} indonesianFirst={indonesianFirst} compare onRate={(r) => answer(OUTCOMES[r])} />
      ) : (
        <WordQuiz key={key} word={word} spell={mode === 'spell'} indonesianFirst={indonesianFirst} onDone={answer} />
      ))}
      {round && !word && (
        <Finished settings={settings} total={total} missed={missed} onAgain={() => setRoundNo(roundNo + 1)} onChange={change} />
      )}
    </Player>
  )
}

type ControlProps = { settings: Settings; onChange: (next: Partial<Settings>) => void }

function Controls({ settings, onChange }: ControlProps) {
  const weak = useLive(countWeak)
  return (
    <Setup title="背單詞" current={`${labelOf(MODES, settings.mode)}・${labelOf(SCOPES, settings.scope)}`}>
      <div className="segmented segmented-wide" role="group" aria-label="練習方式">
        {MODES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={settings.mode === value} onClick={() => onChange({ mode: value })}>
            {label}
          </button>
        ))}
      </div>
      <div className="segmented segmented-wide segmented-tight" role="group" aria-label="單詞範圍">
        {SCOPES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={settings.scope === value} onClick={() => onChange({ scope: value })}>
            {label}{value === 'weak' && weak ? ` ${weak}` : ''}
          </button>
        ))}
      </div>
    </Setup>
  )
}

type FinishedProps = ControlProps & { total: number; missed: string[]; onAgain: () => void }

function Finished({ settings: { scope }, total, missed, onAgain, onChange }: FinishedProps) {
  const message = total ? `這一輪 ${total} 個詞練完了。`
    : scope === 'weak' ? '暫時沒有常錯的詞。答錯的詞會自動放在這裏。'
    : '學完第一課之後，這裏會有學過的詞。想現在開始背，可以選「全部」。'
  return (
    <div className="exercise">
      <p role="status">{message}</p>
      {missed.length > 0 && (
        <section className="lookalikes">
          <h2>這一輪錯過的詞</h2>
          <ul>
            {missed.map((id) => {
              const word = wordById(id)?.word
              return word && <li key={id}><span lang="id">{word.text}</span><span>{word.yue}</span></li>
            })}
          </ul>
          <p className="hint">已放入「常錯」。連續 {STREAK_TO_CLEAR} 輪一次答對，才會移走。</p>
        </section>
      )}
      {total > 0 && <button type="button" className="button button-wide" onClick={onAgain}>再練一輪</button>}
      {total === 0 && <button type="button" className="button button-wide" onClick={() => onChange({ scope: 'all' })}>由全部單詞開始</button>}
      {missed.length > 0 && scope !== 'weak' && (
        <button type="button" className="button button-wide button-quiet" onClick={() => onChange({ scope: 'weak' })}>只練常錯的</button>
      )}
      <button type="button" className="text-button" onClick={exit}>返回今日</button>
    </div>
  )
}
