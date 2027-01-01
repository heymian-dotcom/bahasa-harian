import { mainLessons } from '../../data/content.ts'
import { db } from '../../data/db.ts'
import { useLive } from '../../data/useLive.ts'
import { useNow } from '../../ui/useNow.ts'
import { Icon } from '../../ui/Icon.tsx'
import { go } from '../../ui/useRoute.ts'
import { VoiceNotice } from '../audio/VoiceNotice.tsx'
import { BackupReminder } from '../progress/BackupReminder.tsx'
import { InstallNotice } from './InstallNotice.tsx'
import { loadToday, type Today } from './loadToday.ts'
import { UpdateNotice } from './UpdateNotice.tsx'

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
      <header className="today-hello">
        <UpdateNotice />
        <p className="hello" lang="id">{hello}.</p>
        <p className="hello-yue">{yue}</p>
      </header>
      <button type="button" className="button button-wide practice-link" onClick={() => go('words')}>
        <Icon name="cards" /> 背單詞 <Icon name="next" />
      </button>
      <button type="button" className="button button-wide button-quiet practice-link" onClick={() => go('dictation')}>
        <Icon name="sound" /> 聽寫練習 <Icon name="next" />
      </button>
      <button type="button" className="button button-wide button-quiet practice-link" onClick={() => go('extra')}>
        <Icon name="course" /> 專題加強 <Icon name="next" />
      </button>
      <InstallNotice />
      <VoiceNotice compact />
      <BackupReminder />
      {today && <DailyPlan today={today} />}
    </div>
  )
}

function DailyPlan({ today }: { today: Today }) {
  const { plan, next, learnedToday, started } = today
  const idle = plan.reviews === 0 && !plan.newLesson
  return (
    <>
      <section className="today-plan">
        {idle ? (
          <>
            <h1>今日完成</h1>
            <p>{next ? '明日再來複習。想多學一點，可以現在上下一課。' : '所有課都學完了，之後每日複習到期的卡就可以。'}</p>
          </>
        ) : (
          <>
            <h1>今日約 {plan.minutes} 分鐘</h1>
            <ol className="today-steps">
              {plan.reviews > 0 && <li>複習 {plan.reviews} 張卡</li>}
              {plan.newLesson && next && <li>{started ? '繼續' : '新課'}：{next.title}</li>}
            </ol>
            {!plan.newLesson && next && !learnedToday && plan.reviews > 0 && (
              <p className="hint">今日要複習的較多，先不學新課。</p>
            )}
          </>
        )}
      </section>
      <div className="today-action">
        {!idle && (
          <button type="button" className="button button-wide button-start" onClick={() => go('session')}>
            開始
          </button>
        )}
        {idle && next && (
          <button type="button" className="button button-wide button-quiet" onClick={() => go(`lesson/${next.id}`)}>
            多學一課：{next.title}
          </button>
        )}
      </div>
    </>
  )
}
