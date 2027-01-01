import { mainLessons } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { useNow } from '../../ui/useNow.ts'
import { go } from '../../ui/useRoute.ts'
import { countWeak } from '../words/deck.ts'
import { VoiceNotice } from '../audio/VoiceNotice.tsx'
import { BackupReminder } from '../progress/BackupReminder.tsx'
import { InstallNotice } from './InstallNotice.tsx'
import { loadToday, type Today } from './loadToday.ts'
import { UpdateBanner } from './UpdateNotice.tsx'

const greeting = (hour: number): [string, string] => {
  if (hour >= 4 && hour < 11) return ['Selamat pagi', '早晨']
  if (hour >= 11 && hour < 15) return ['Selamat siang', '午安']
  if (hour >= 15 && hour < 18) return ['Selamat sore', '午安']
  return ['Selamat malam', '晚上好']
}

export function TodayPage() {
  const now = useNow()
  const today = useLive(() => loadToday(db, mainLessons, now), [now])
  const [hello, yue] = greeting(new Date(now).getHours())
  return (
    <div className="page today">
      <UpdateBanner />
      <section className="today-hero">
        <header>
          <p className="hello" lang="id">{hello}</p>
          <p className="hello-yue">{yue}</p>
        </header>
        {today && <DailyPlan today={today} />}
      </section>
      <Practice />
      <InstallNotice />
      <VoiceNotice compact />
      <BackupReminder />
    </div>
  )
}

function DailyPlan({ today }: { today: Today }) {
  const { plan, next, learnedToday, started } = today
  const idle = plan.reviews === 0 && !plan.newLesson
  return (
    <div className="today-plan">
      <h1>{idle ? '今日完成' : `今日約 ${plan.minutes} 分鐘`}</h1>
      {idle && <p>{next ? '明日再來複習。' : '所有課都學完了，之後每日複習就可以。'}</p>}
      {plan.reviews > 0 && <p>複習 {plan.reviews} 張卡</p>}
      {plan.newLesson && next && <p>{started ? '繼續' : '新課'}：{next.title}</p>}
      {!idle && !plan.newLesson && next && !learnedToday && <p>要複習的較多，今日先不學新課。</p>}
      {!idle && <button type="button" className="button button-wide button-start" onClick={() => go('session')}>開始</button>}
      {idle && next && (
        <button type="button" className="button button-wide button-start" onClick={() => go(`lesson/${next.id}`)}>
          多學一課
        </button>
      )}
    </div>
  )
}

/** 自選練習，不影響每日進度。 */
function Practice() {
  const weak = useLive(countWeak)
  const items: [path: string, label: string, note: string][] = [
    ['words', '背單詞', '每輪 10 個'],
    ['words/weak', '常錯的詞', weak ? `${weak} 個` : '暫時沒有'],
    ['words/similar', '相似詞', '並排分清'],
    ['dictation', '聽寫', '聽完打出來'],
  ]
  return (
    <nav className="practice" aria-label="自選練習">
      {items.map(([path, label, note]) => (
        <a key={path} href={`#/${path}`}>
          <b>{label}</b>
          <span>{note}</span>
        </a>
      ))}
    </nav>
  )
}
