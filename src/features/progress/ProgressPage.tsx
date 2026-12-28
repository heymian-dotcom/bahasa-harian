import { focusLabel, lessonForFocus, lessons } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { weakest } from '../../lib/progress.ts'
import { dayEnd } from '../../lib/srs.ts'
import { useNow } from '../../ui/useNow.ts'
import { go } from '../../ui/useRoute.ts'
import { useAudio } from '../audio/AudioProvider.tsx'
import { VoiceSteps } from '../audio/VoiceSteps.tsx'
import { BackupPanel } from './BackupPanel.tsx'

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
  return (
    <div className="page progress">
      <h1>進度</h1>
      <dl className="stats">
        <div><dt>已學詞彙</dt><dd>{data.words}</dd></div>
        <div><dt>今日到期</dt><dd>{data.due}</dd></div>
        <div><dt>完成課數</dt><dd>{data.done.size}<small>／{lessons.length}</small></dd></div>
      </dl>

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
        <h2>印尼語語音</h2>
        <p>{status === 'ready' ? '已安裝，可以正常播放。' : status === 'loading' ? '正在檢查……' : '這部裝置還未安裝。'}</p>
        {status === 'missing' && <VoiceSteps />}
      </section>
    </div>
  )
}
