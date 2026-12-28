import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { MISSIONS } from '../data/missions'
import { BADGES, levelInfo } from '../data/gamify'
import { SCAM_SCENARIOS } from '../data/scenarios'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import DailyChallenge from '../components/DailyChallenge'
import { getLocalDateKey, practiceEventName, readPracticeData } from '../lib/practiceStorage'
import { supabase } from '../lib/supabase'

const ROUTINE_COPY = {
  en: {
    eyebrow: 'A SMALL DAILY HABIT', title: 'Your safety routine', description: 'Three small habits that make a big difference when you use your phone.',
    items: ['Pause before opening an unexpected link', 'Keep OTPs, PINs and passwords private', 'Verify requests through an official app or number'],
    progress: 'completed today', complete: 'Lovely work. You have practised all three habits today.',
  },
  ta: {
    eyebrow: 'தினசரி சிறிய பழக்கம்', title: 'உங்கள் பாதுகாப்புப் பழக்கம்', description: 'கைபேசியைப் பயன்படுத்தும்போது உதவும் மூன்று எளிய பாதுகாப்புப் பழக்கங்கள்.',
    items: ['எதிர்பாராத இணைப்பைத் திறப்பதற்கு முன் நிதானிக்கவும்', 'OTP, PIN மற்றும் கடவுச்சொற்களை ரகசியமாக வைத்திருக்கவும்', 'அதிகாரப்பூர்வ செயலி அல்லது எண்ணின் மூலம் சரிபார்க்கவும்'],
    progress: 'இன்று முடிக்கப்பட்டது', complete: 'அருமை. இன்று மூன்று பாதுகாப்புப் பழக்கங்களையும் பயிற்சி செய்துவிட்டீர்கள்.',
  },
}

const QUICK_COPY = {
  en: {
    greeting: ['Good morning', 'Good afternoon', 'Good evening'],
    eyebrow: 'YOUR PERSONAL SAFETY SPACE',
    title: 'Build confidence in your digital world.',
    description: 'Learn at your own pace, practise real-life situations and know what to do when something feels wrong.',
    continue: 'Continue learning', start: 'Start your first lesson', explore: 'Explore Scam Lab',
    progress: 'Your learning progress', completed: 'missions completed', lessons: 'lessons completed',
    quickLabel: 'HERE WHEN YOU NEED IT', quickTitle: 'Choose what you need right now',
    learnTitle: 'Learn the essentials', learnText: 'Short, simple lessons that build everyday digital confidence.',
    practiceTitle: 'Practise safely', practiceText: 'Make decisions in realistic scam situations without any real risk.',
    checkTitle: 'Check a message', checkText: 'Walk through warning signs before you click, reply or pay.',
    helpTitle: 'Get urgent help', helpText: 'Find calm, step-by-step guidance if something has already happened.',
    missionsEyebrow: 'YOUR LEARNING PATH', missionsTitle: 'Learn one useful skill at a time', missionsText: 'Pick up where you left off. You can revisit any completed lesson.',
    all: 'All', inProgress: 'In progress', notStarted: 'Not started', completedFilter: 'Completed', search: 'Search lessons',
    searchPlaceholder: 'Search topics such as UPI, passwords or phone…', noMatches: 'No lessons match your search. Try another word.',
    mission: 'MISSION', lessonsLabel: 'lessons', startMission: 'Start learning', continueMission: 'Continue', reviewMission: 'Review lessons',
    postTestEyebrow: 'YOU HAVE COMPLETED THE LEARNING PATH', postTestTitle: 'Ready to check what you have learned?', postTestText: 'Take the final assessment to compare your knowledge with your starting point.', postTestButton: 'Take the post-test', postTestResult: 'View your post-test result', postTestScore: 'Your final score',
    badgesEyebrow: 'EVERY STEP COUNTS', badgesTitle: 'Your achievements', badgeCount: 'earned',
    emergencyEyebrow: 'KEEP THIS NUMBER CLOSE', emergencyTitle: 'Need to report financial cyber fraud?', emergencyText: 'Contact your bank immediately and call the national cyber fraud helpline. Acting quickly matters.', call1930: 'Call 1930', report: 'Report online',
    footer: 'Digital confidence for everyone. Pause · Verify · Protect.',
  },
  ta: {
    greeting: ['காலை வணக்கம்', 'மதிய வணக்கம்', 'மாலை வணக்கம்'],
    eyebrow: 'உங்களுக்கான பாதுகாப்பான கற்றல் இடம்',
    title: 'டிஜிட்டல் உலகில் நம்பிக்கையுடன் செயல்படுங்கள்.',
    description: 'உங்கள் வேகத்தில் கற்றுக்கொள்ளுங்கள், உண்மையான சூழல்களைப் பயிற்சி செய்யுங்கள், ஏதாவது தவறாகத் தோன்றினால் என்ன செய்ய வேண்டும் என்பதை அறியுங்கள்.',
    continue: 'கற்றலைத் தொடருங்கள்', start: 'முதல் பாடத்தைத் தொடங்குங்கள்', explore: 'மோசடி பயிற்சியைப் பாருங்கள்',
    progress: 'உங்கள் கற்றல் முன்னேற்றம்', completed: 'பயிற்சிகள் முடிந்தன', lessons: 'பாடங்கள் முடிந்தன',
    quickLabel: 'உங்களுக்குத் தேவைப்படும் போது', quickTitle: 'இப்போது உங்களுக்கு என்ன உதவி தேவை?',
    learnTitle: 'அடிப்படைகளைக் கற்றுக்கொள்ளுங்கள்', learnText: 'தினசரி டிஜிட்டல் நம்பிக்கையை வளர்க்கும் எளிய பாடங்கள்.',
    practiceTitle: 'பாதுகாப்பாகப் பயிற்சி செய்யுங்கள்', practiceText: 'உண்மையான ஆபத்தில்லாமல் மோசடி சூழல்களில் முடிவெடுங்கள்.',
    checkTitle: 'செய்தியைச் சரிபார்க்கவும்', checkText: 'கிளிக் செய்வதற்கு, பதிலளிப்பதற்கு அல்லது பணம் செலுத்துவதற்கு முன் எச்சரிக்கை அறிகுறிகளைப் பாருங்கள்.',
    helpTitle: 'உதவி பெறுங்கள்', helpText: 'ஏற்கனவே ஏதாவது நடந்திருந்தால் அமைதியாக அடுத்த படிகளை அறியுங்கள்.',
    missionsEyebrow: 'உங்கள் கற்றல் பாதை', missionsTitle: 'ஒவ்வொரு முறையும் ஒரு பயனுள்ள திறனைக் கற்றுக்கொள்ளுங்கள்', missionsText: 'நீங்கள் நிறுத்திய இடத்திலிருந்து தொடருங்கள். முடித்த பாடங்களை மீண்டும் பார்க்கலாம்.',
    all: 'அனைத்தும்', inProgress: 'நடைபெறுகிறது', notStarted: 'தொடங்கவில்லை', completedFilter: 'முடிந்தது', search: 'பாடங்களைத் தேடுங்கள்',
    searchPlaceholder: 'UPI, கடவுச்சொல் அல்லது கைபேசி போன்ற தலைப்புகளைத் தேடுங்கள்…', noMatches: 'தேடலுக்கு பொருந்தும் பாடங்கள் இல்லை. வேறு சொல்லை முயற்சிக்கவும்.',
    mission: 'பயிற்சி', lessonsLabel: 'பாடங்கள்', startMission: 'கற்றலைத் தொடங்குங்கள்', continueMission: 'தொடருங்கள்', reviewMission: 'மீண்டும் பாருங்கள்',
    postTestEyebrow: 'கற்றல் பயணத்தை முடித்துவிட்டீர்கள்', postTestTitle: 'நீங்கள் கற்றுக்கொண்டதைச் சரிபார்க்கத் தயாரா?', postTestText: 'உங்கள் ஆரம்ப அறிவுடன் ஒப்பிட இறுதி மதிப்பீட்டை எழுதுங்கள்.', postTestButton: 'பிந்தைய தேர்வை எழுதுங்கள்', postTestResult: 'பிந்தைய தேர்வு முடிவைப் பாருங்கள்', postTestScore: 'உங்கள் இறுதி மதிப்பெண்',
    badgesEyebrow: 'ஒவ்வொரு படியும் முக்கியம்', badgesTitle: 'உங்கள் சாதனைகள்', badgeCount: 'பெறப்பட்டது',
    emergencyEyebrow: 'இந்த எண்ணை நினைவில் வைத்துக்கொள்ளுங்கள்', emergencyTitle: 'நிதி இணைய மோசடியைப் புகாரளிக்க வேண்டுமா?', emergencyText: 'உடனே உங்கள் வங்கியைத் தொடர்புகொண்டு தேசிய இணைய நிதி மோசடி உதவி எண்ணை அழைக்கவும். விரைவாகச் செயல்படுவது முக்கியம்.', call1930: '1930 அழைக்கவும்', report: 'ஆன்லைனில் புகாரளிக்கவும்',
    footer: 'அனைவருக்கும் டிஜிட்டல் நம்பிக்கை. நிதானியுங்கள் · சரிபாருங்கள் · பாதுகாப்பாக இருங்கள்.',
  },
}

const ROUTINE_STORAGE_PREFIX = 'digital-suraksha:routine:v1:'

function readRoutine(userId, date) {
  try {
    const parsed = JSON.parse(localStorage.getItem(`${ROUTINE_STORAGE_PREFIX}${userId || 'guest'}:${date}`) || '[]')
    return [0, 1, 2].map((index) => Boolean(parsed[index]))
  } catch {
    return [false, false, false]
  }
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const { profile, missions, badges } = useProgress()
  const location = useLocation()
  const navigate = useNavigate()
  const language = i18n.resolvedLanguage?.startsWith('ta') ? 'ta' : 'en'
  const c = QUICK_COPY[language]
  const routineCopy = ROUTINE_COPY[language]
  const today = getLocalDateKey()
  const [practice, setPractice] = useState(() => readPracticeData(user?.id).scenarios)
  const [lessonChecks, setLessonChecks] = useState(() => readPracticeData(user?.id).lessonChecks)
  const [routine, setRoutine] = useState(() => readRoutine(user?.id, today))
  const [postTestResult, setPostTestResult] = useState(undefined)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const searchRef = useRef(null)

  useEffect(() => {
    let live = true

    async function loadPostTestResult() {
      const { data, error } = await supabase
        .from('assessment_results')
        .select('score, total_questions')
        .eq('user_id', user.id)
        .eq('assessment_type', 'post')
        .maybeSingle()

      if (!live) return
      setPostTestResult(error ? null : data)
    }

    loadPostTestResult()
    return () => { live = false }
  }, [user.id])

  useEffect(() => {
    const refresh = () => {
      const data = readPracticeData(user?.id)
      setPractice(data.scenarios)
      setLessonChecks(data.lessonChecks)
    }
    window.addEventListener(practiceEventName(), refresh)
    return () => window.removeEventListener(practiceEventName(), refresh)
  }, [user?.id])

  useEffect(() => {
    setRoutine(readRoutine(user?.id, today))
  }, [user?.id, today])

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        document.getElementById('missions')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    if (location.hash !== '#missions') return undefined
    const timer = window.setTimeout(() => document.getElementById('missions')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  const totalLessons = MISSIONS.reduce((sum, mission) => sum + mission.lessons.length, 0)
  const lessonsDone = MISSIONS.reduce((sum, mission) => sum + Math.min(missions[mission.id]?.lessons_done ?? 0, mission.lessons.length), 0)
  const done = MISSIONS.filter((mission) => missions[mission.id]?.completed).length
  const completion = Math.round((lessonsDone / Math.max(1, totalLessons)) * 100)
  const nextLesson = MISSIONS.find((mission) => (missions[mission.id]?.lessons_done ?? 0) < mission.lessons.length) || MISSIONS[0]
  const level = levelInfo(profile.xp)
  const firstName = profile.display_name?.trim().split(/\s+/)[0] || (language === 'ta' ? 'நண்பரே' : 'Friend')
  const hour = new Date().getHours()
  const greeting = c.greeting[hour < 12 ? 0 : hour < 17 ? 1 : 2]
  const scenariosExplored = Object.values(practice).filter((item) => item.attempts > 0).length
  const totalAttempts = Object.values(practice).reduce((sum, item) => sum + (item.attempts || 0), 0)
  const safeChoices = Object.values(practice).reduce((sum, item) => sum + (item.safeChoices || 0), 0)
  const routineDone = routine.filter(Boolean).length
  const reviewItems = MISSIONS.flatMap((mission) => Object.entries(lessonChecks[mission.id] || {})
    .filter(([, result]) => result && !result.correct)
    .map(([index]) => ({ mission, index: Number(index), lesson: mission.lessons[Number(index)] })))
    .slice(0, 3)

  const toggleRoutine = (index) => {
    setRoutine((previous) => {
      const next = previous.map((value, itemIndex) => itemIndex === index ? !value : value)
      try { localStorage.setItem(`${ROUTINE_STORAGE_PREFIX}${user?.id || 'guest'}:${today}`, JSON.stringify(next)) } catch { /* Storage is optional. */ }
      return next
    })
  }

  const visibleMissions = useMemo(() => MISSIONS.filter((mission) => {
    const progress = missions[mission.id]
    const complete = Boolean(progress?.completed)
    const started = (progress?.lessons_done ?? 0) > 0 && !complete
    const statusMatch = filter === 'all' || (filter === 'completed' && complete) || (filter === 'in-progress' && started) || (filter === 'not-started' && !complete && !started)
    const searchable = `${t(`missions.${mission.id}.title`)} ${t(`missions.${mission.id}.summary`)} ${mission.lessons.map((lesson) => lesson[language]?.title || lesson.en?.title || '').join(' ')}`.toLowerCase()
    return statusMatch && searchable.includes(search.trim().toLowerCase())
  }), [filter, language, missions, search, t])

  const filters = [
    { id: 'all', label: c.all },
    { id: 'in-progress', label: c.inProgress },
    { id: 'not-started', label: c.notStarted },
    { id: 'completed', label: c.completedFilter },
  ]

  return (
    <div className="dashboard-v3">
      <section className="welcome-grid">
        <div className="welcome-copy">
          <p className="eyebrow welcome-eyebrow"><span className="live-dot" />{c.eyebrow}</p>
          <p className="welcome-greeting">{greeting}, {firstName}</p>
          <h1>{c.title}</h1>
          <p className="welcome-description">{c.description}</p>
          <div className="welcome-actions">
            <Link className="btn welcome-primary" to={`/mission/${nextLesson.id}`}>{lessonsDone ? c.continue : c.start} <span>→</span></Link>
            <Link className="welcome-secondary" to="/scam-lab">{c.explore} <span>↗</span></Link>
          </div>
          <div className="welcome-trust"><span>✓</span>{language === 'ta' ? 'உங்கள் வேகத்தில் கற்றுக்கொள்ளுங்கள். எதையும் தவறவிட வேண்டிய அவசியமில்லை.' : 'Learn at your own pace. There is no timer and no pressure.'}</div>
        </div>
        <aside className="journey-card">
          <div className="journey-card-heading"><span>{c.progress}</span><span className="journey-card-icon">✦</span></div>
          <div className="journey-ring-wrap">
            <div className="journey-ring" style={{ '--journey-progress': `${completion * 3.6}deg` }}>
              <div className="journey-ring-center"><strong>{completion}%</strong><span>{language === 'ta' ? 'மொத்தம்' : 'overall'}</span></div>
            </div>
          </div>
          <div className="journey-stats">
            <div><strong>{done}<small>/{MISSIONS.length}</small></strong><span>{c.completed}</span></div>
            <div><strong>{lessonsDone}<small>/{totalLessons}</small></strong><span>{c.lessons}</span></div>
          </div>
          <div className="journey-level"><span>{language === 'ta' ? 'தற்போதைய நிலை' : 'CURRENT LEVEL'}</span><strong>{t(`levels.${level.cur.name}`)}</strong></div>
        </aside>
        <div className="welcome-decoration welcome-decoration-one" aria-hidden="true" />
        <div className="welcome-decoration welcome-decoration-two" aria-hidden="true" />
      </section>

      <section className="quick-actions-section">
        <div className="section-heading-v3"><div><p className="eyebrow">{c.quickLabel}</p><h2>{c.quickTitle}</h2></div></div>
        <div className="quick-action-grid">
          <Link to="/#missions" className="quick-action-card quick-learn"><span className="quick-action-icon">⌁</span><span className="quick-action-text"><strong>{c.learnTitle}</strong><small>{c.learnText}</small></span><span className="quick-action-arrow">→</span></Link>
          <Link to="/scam-lab" className="quick-action-card quick-practise"><span className="quick-action-icon">◇</span><span className="quick-action-text"><strong>{c.practiceTitle}</strong><small>{c.practiceText}</small></span><span className="quick-action-arrow">→</span></Link>
          <Link to="/message-check" className="quick-action-card quick-check"><span className="quick-action-icon">⌕</span><span className="quick-action-text"><strong>{c.checkTitle}</strong><small>{c.checkText}</small></span><span className="quick-action-arrow">→</span></Link>
          <Link to="/help" className="quick-action-card quick-help"><span className="quick-action-icon">+</span><span className="quick-action-text"><strong>{c.helpTitle}</strong><small>{c.helpText}</small></span><span className="quick-action-arrow">→</span></Link>
        </div>
      </section>

      <section className="dashboard-practice-grid">
        <div className="routine-card">
          <div className="routine-heading"><div><p className="eyebrow">{routineCopy.eyebrow}</p><h2>{routineCopy.title}</h2><p>{routineCopy.description}</p></div><div className="routine-count"><strong>{routineDone}/3</strong><span>{language === 'ta' ? 'இன்று' : 'today'}</span></div></div>
          <div className="routine-progress"><span style={{ width: `${(routineDone / 3) * 100}%` }} /></div>
          <div className="routine-list">
            {routineCopy.items.map((item, index) => (
              <label className={`routine-item${routine[index] ? ' routine-item-done' : ''}`} key={item}>
                <input type="checkbox" checked={routine[index]} onChange={() => toggleRoutine(index)} />
                <span className="routine-custom-check" aria-hidden="true">{routine[index] ? '✓' : ''}</span>
                <span>{item}</span>
              </label>
            ))}
          </div>
          {routineDone === 3 && <p className="routine-complete" role="status">✓ {routineCopy.complete}</p>}
          <p className="routine-storage-note">{language === 'ta' ? 'இந்தச் சரிபார்ப்பு இந்தச் சாதனத்தில் மட்டுமே சேமிக்கப்படும்.' : 'Your checklist is saved on this device for today.'}</p>
        </div>
        <div className="practice-snapshot">
          <div className="snapshot-top"><div><p className="eyebrow">{language === 'ta' ? 'பாதுகாப்புப் பயிற்சி' : 'PRACTICE SNAPSHOT'}</p><h2>{language === 'ta' ? 'பயிற்சியில் உங்கள் முன்னேற்றம்' : 'Learning by doing'}</h2></div><span className="snapshot-shield">✓</span></div>
          <p>{language === 'ta' ? 'ஒவ்வொரு சூழலையும் முயற்சிப்பது எச்சரிக்கை அறிகுறிகளை அடையாளம் காண உதவும்.' : 'Every practice scenario helps you recognise warning signs before you meet them in real life.'}</p>
          <div className="snapshot-metrics"><div><strong>{scenariosExplored}/{SCAM_SCENARIOS.length}</strong><span>{language === 'ta' ? 'சூழல்கள்' : 'scenarios tried'}</span></div><div><strong>{totalAttempts}</strong><span>{language === 'ta' ? 'முயற்சிகள்' : 'attempts'}</span></div><div><strong>{safeChoices}</strong><span>{language === 'ta' ? 'பாதுகாப்பான தேர்வுகள்' : 'safer choices'}</span></div></div>
          <Link className="snapshot-link" to="/scam-lab">{language === 'ta' ? 'பயிற்சியைத் தொடருங்கள்' : 'Continue practising'} <span>→</span></Link>
        </div>
      </section>

      {reviewItems.length > 0 && (
        <section className="review-queue-card">
          <div className="review-queue-heading">
            <div><p className="eyebrow">{language === 'ta' ? 'மீண்டும் பயிற்சி செய்யுங்கள்' : 'SMART REVIEW'}</p><h2>{language === 'ta' ? 'இன்னும் வலுப்படுத்த வேண்டிய பாடங்கள்' : 'Let’s strengthen what felt tricky'}</h2><p>{language === 'ta' ? 'தவறான பதில்கள் உங்களுக்கு என்ன மீண்டும் பயிற்சி செய்ய வேண்டும் என்பதை காட்டுகின்றன.' : 'Your recent practice helps us bring back the ideas worth revisiting.'}</p></div>
            <span className="review-queue-symbol">↻</span>
          </div>
          <div className="review-queue-list">
            {reviewItems.map(({ mission, index, lesson }) => (
              <Link className="review-queue-item" to={`/mission/${mission.id}?lesson=${index}`} key={`${mission.id}-${index}`}>
                <span className="review-queue-icon">{mission.icon}</span>
                <span><strong>{lesson[language]?.title || lesson.en?.title}</strong><small>{t(`missions.${mission.id}.title`)}</small></span>
                <b>→</b>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="challenge-section-v3">
        <DailyChallenge />
      </section>

      <section className="missions-section-v3" id="missions">
        <div className="section-heading-v3 mission-heading-v3"><div><p className="eyebrow">{c.missionsEyebrow}</p><h2>{c.missionsTitle}</h2><p>{c.missionsText}</p></div><span className="mission-total-pill">{done}/{MISSIONS.length} {language === 'ta' ? 'முடிந்தது' : 'complete'}</span></div>
        <div className="mission-toolbar-v3">
          <div className="mission-filters-v3" role="group" aria-label={c.missionsTitle}>
            {filters.map((item) => <button key={item.id} type="button" onClick={() => setFilter(item.id)} className={filter === item.id ? 'mission-filter-v3 active' : 'mission-filter-v3'} aria-pressed={filter === item.id}>{item.label}</button>)}
          </div>
          <label className="mission-search-v3"><span aria-hidden="true">⌕</span><input ref={searchRef} type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={c.searchPlaceholder} aria-label={c.search} /><kbd>⌘ K / Ctrl K</kbd></label>
        </div>
        {visibleMissions.length ? (
          <div className="mission-grid-v3">
            {visibleMissions.map((mission) => {
              const progress = missions[mission.id]
              const lessonCount = Math.min(progress?.lessons_done ?? 0, mission.lessons.length)
              const percent = Math.round((lessonCount / mission.lessons.length) * 100)
              const complete = Boolean(progress?.completed)
              const started = lessonCount > 0 && !complete
              const status = complete ? c.completedFilter : started ? c.inProgress : c.notStarted
              const action = complete ? c.reviewMission : started ? c.continueMission : c.startMission
              return (
                <article className={`mission-card-v3${complete ? ' is-complete' : started ? ' is-active' : ''}`} key={mission.id}>
                  <div className="mission-card-v3-top"><span className="mission-icon-v3">{mission.icon}</span><span className={`mission-status-v3${complete ? ' status-complete' : started ? ' status-active' : ''}`}>{complete ? '✓ ' : ''}{status}</span></div>
                  <p className="mission-card-v3-number">{c.mission} {String(MISSIONS.indexOf(mission) + 1).padStart(2, '0')}</p>
                  <h3>{t(`missions.${mission.id}.title`)}</h3>
                  <p className="mission-card-v3-description">{t(`missions.${mission.id}.summary`)}</p>
                  <div className="mission-card-v3-meta"><span>{lessonCount}/{mission.lessons.length} {c.lessonsLabel}</span><strong>{percent}%</strong></div>
                  <div className="mission-mini-path" aria-label={`${lessonCount} of ${mission.lessons.length} lessons completed`}>
                    {mission.lessons.map((lesson, index) => <span key={`${mission.id}-node-${index}`} className={index < lessonCount ? 'mini-node mini-node-done' : index === lessonCount ? 'mini-node mini-node-current' : 'mini-node'} title={lesson[language]?.title || lesson.en?.title}>{index < lessonCount ? '✓' : index + 1}</span>)}
                    <span className={`mini-node mini-node-finish${complete ? ' mini-node-finish-done' : ''}`} title={language === 'ta' ? 'இறுதிச் சவால்' : 'Unit checkpoint'}>★</span>
                  </div>
                  <div className="mission-card-v3-track"><span style={{ width: `${percent}%` }} /></div>
                  <Link to={`/mission/${mission.id}`} className="mission-card-v3-action">{action}<span>→</span></Link>
                </article>
              )
            })}
          </div>
        ) : <div className="mission-empty-v3">{c.noMatches}</div>}
      </section>

      {done === MISSIONS.length && (
        <section className="posttest-prompt" aria-labelledby="posttest-prompt-title">
          <div className="posttest-prompt-copy">
            <p className="eyebrow">{c.postTestEyebrow}</p>
            <h2 id="posttest-prompt-title">{c.postTestTitle}</h2>
            <p>{c.postTestText}</p>
            {postTestResult && (
              <span className="posttest-prompt-score">{c.postTestScore}: {postTestResult.score}/{postTestResult.total_questions || 10}</span>
            )}
          </div>
          <button
  type="button"
  className="btn posttest-prompt-button"
  onClick={() => navigate('/post-test')}
>
  {postTestResult ? c.postTestResult : c.postTestButton} <span>→</span>
</button>
        </section>
      )}

      <section className="achievements-section-v3">
        <div className="section-heading-v3"><div><p className="eyebrow">{c.badgesEyebrow}</p><h2>{c.badgesTitle}</h2></div><span className="mission-total-pill">{badges.length}/{BADGES.length} {c.badgeCount}</span></div>
        <div className="achievement-grid-v3">
          {BADGES.map((badge) => {
            const earned = badges.includes(badge.id)
            return <article className={`achievement-v3${earned ? ' earned' : ''}`} key={badge.id}><span className="achievement-v3-icon">{earned ? badge.icon : '◇'}</span><div><strong>{t(`badges.${badge.id}.name`)}</strong><small>{earned ? c.badgeCount : t(`badges.${badge.id}.desc`)}</small></div>{earned && <span className="achievement-v3-check">✓</span>}</article>
          })}
        </div>
      </section>

      <section className="emergency-strip-v3">
        <div className="emergency-strip-mark">!</div><div className="emergency-strip-copy"><p className="eyebrow">{c.emergencyEyebrow}</p><h2>{c.emergencyTitle}</h2><p>{c.emergencyText}</p><small>{language === 'ta' ? 'தேசிய இணைய நிதி மோசடி உதவி எண்' : 'National cyber financial fraud helpline'}</small></div>
        <div className="emergency-strip-actions"><a className="emergency-call-btn" href="tel:1930">{c.call1930} <span>↗</span></a><a className="emergency-report-btn" href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">{c.report} ↗</a></div>
      </section>
    </div>
  )
}
