import { lessonById } from './data/content.ts'
import { go, useRoute } from './ui/useRoute.ts'
import { CoursePage, ExtraPage } from './features/course/CoursePage.tsx'
import { DictationPractice } from './features/exercises/DictationPractice.tsx'
import { LessonPlayer } from './features/lesson/LessonPlayer.tsx'
import { ProgressPage } from './features/progress/ProgressPage.tsx'
import { SearchPage } from './features/search/SearchPage.tsx'
import { TodayPage } from './features/today/TodayPage.tsx'
import { TodaySession } from './features/today/TodaySession.tsx'
import { WordDrill } from './features/words/WordDrill.tsx'
import { Icon, type IconName } from './ui/Icon.tsx'

const TABS: { path: string; label: string; icon: IconName }[] = [
  { path: '', label: '今日', icon: 'today' },
  { path: 'course', label: '課程', icon: 'course' },
  { path: 'search', label: '查閱', icon: 'search' },
  { path: 'progress', label: '進度', icon: 'progress' },
]

const PAGES = { course: CoursePage, extra: ExtraPage, search: SearchPage, progress: ProgressPage }

export function App() {
  const [head = '', id = ''] = useRoute()
  if (head === 'dictation') return <DictationPractice />
  if (head === 'words') return <WordDrill key={id} start={id} />
  if (head === 'session') return <TodaySession />
  const lesson = head === 'lesson' ? lessonById(id) : undefined
  if (lesson) return <LessonPlayer key={lesson.id} lesson={lesson} onExit={() => go(lesson.unit.startsWith('X') ? 'extra' : 'course')} />

  const Page = PAGES[head as keyof typeof PAGES] ?? TodayPage
  return (
    <>
      <main>
        <Page />
      </main>
      <nav className="tabs" aria-label="主選單">
        {TABS.map((t) => (
          <a
            key={t.path}
            href={`#/${t.path}`}
            aria-current={t.path === (head === 'extra' ? 'course' : head in PAGES ? head : '') ? 'page' : undefined}
          >
            <Icon name={t.icon} />
            {t.label}
          </a>
        ))}
      </nav>
    </>
  )
}
