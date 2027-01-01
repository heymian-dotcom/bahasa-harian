import { extraCourse, focusLabel, lessonForFocus, mainLessons } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { weakest } from '../../lib/progress.ts'
import { dayEnd } from '../../lib/srs.ts'
import { useNow } from '../../ui/useNow.ts'
import { go } from '../../ui/useRoute.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { VoiceSteps } from '../audio/VoiceSteps.tsx'
import { UpdateNotice } from '../today/UpdateNotice.tsx'
import { BackupPanel } from './BackupPanel.tsx'

const extraTotal = extraCourse.flatMap((l) => l.units.flatMap((u) => u.lessons)).length

const load = async (now: number) => {
  const [words, due, done, attempts] = await Promise.all([
    db.cards.filter((c) => c.kind === 'word').count(),
    db.cards.where('due').below(dayEnd(now)).count(),
    db.lessons.filter((l) => l.completedAt !== undefined).primaryKeys(),
    db.attempts.toArray(),
  ])
  return { words, due, done: new Set(done), weak: weakest(attempts) }
}

export function ProgressPage() {
  const now = useNow()
  const data = useLive(() => load(now), [now])
  const { status } = useAudio()
  if (!data) return null
  const mainDone = mainLessons.filter((l) => data.done.has(l.id)).length
  return (
    <div className="page progress">
      <h1>進度</h1>
      <dl className="stats">
        <div><dt>已學詞彙</dt><dd>{data.words}</dd></div>
        <div><dt>今日到期</dt><dd>{data.due}</dd></div>
        <div><dt>完成課數</dt><dd>{mainDone}<small>／{mainLessons.length}</small></dd></div>
      </dl>
      {data.done.size > mainDone && <p className="hint">另外完成了專題 {data.done.size - mainDone}／{extraTotal} 課。</p>}

      <section>
        <h2>最弱的 3 項</h2>
        {data.weak.length === 0 ? (
          <p className="hint">多做幾課練習，這裏會列出最常錯的音和語法點。</p>
        ) : (
          <ol className="weak">
            {data.weak.map((w) => {
              const lesson = lessonForFocus(w.focus, data.done)
              return (
                <li key={w.focus}>
                  <span className="weak-label">{focusLabel(w.focus)}</span>
                  <span className="weak-rate">最近 {w.attempts} 次，錯 {Math.round(w.errorRate * 100)}%</span>
                  {lesson && (
                    <button type="button" className="text-button" onClick={() => go(`lesson/${lesson.id}`)}>
                      重溫「{lesson.title}」
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        )}
      </section>

      <BackupPanel />

      <section>
        <h2>發音</h2>
        <p>詞和句子都有內置音檔，手機靜音也聽得到。播過一次的，離線都可以再聽。</p>
        {status === 'missing' && (
          <details>
            <summary>離線時想聽未播過的發音</summary>
            <p>要安裝裝置的印尼語語音，App 播不到音檔時會改用它。</p>
            <VoiceSteps />
          </details>
        )}
      </section>

      <section>
        <h2>版本</h2>
        <UpdateNotice />
      </section>
    </div>
  )
}
