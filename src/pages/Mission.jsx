import { useEffect, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useProgress } from '../context/ProgressContext'
import { useAuth } from '../context/AuthContext'
import { MISSIONS, PASS_MARK } from '../data/missions'
import { recordLessonCheck, readPracticeData } from '../lib/practiceStorage'

const UI = {
  en: {
    back: 'Learning path', unit: 'UNIT', path: 'YOUR LEARNING PATH', lesson: 'Lesson', of: 'of', checkpoint: 'Unit checkpoint',
    quickCheck: 'QUICK PRACTICE', question: 'Make the safe choice', choose: 'Choose the response you would use in real life.',
    correct: 'That is the safer choice!', wrong: 'Good moment to learn.', correctExplanation: 'You recognised the safer action. Keep using this habit outside the lesson.',
    tryAgain: 'Try again', continueAnyway: 'Continue and review later', continue: 'Continue lesson', next: 'Next lesson',
    remember: 'Remember this', why: 'Why this matters', reward: 'LESSON REWARD', xp: 'XP', noPressure: 'Mistakes are practice. You do not lose hearts or progress.',
    progress: 'UNIT PROGRESS', complete: 'Unit complete!', passed: 'You are building safer habits.', notPassed: 'A few ideas need another look.',
    resultScore: 'safe choices remembered', required: 'choices needed to pass', earned: 'XP earned', review: 'Review a lesson', reviewMissed: 'Strengthen these lessons',
    allChecks: 'All lesson checks', passedUnit: 'Unit mastered', notYet: 'Not mastered yet',
    oldProgress: 'You completed this unit before the practice checks were added. Revisit the lessons to build a new practice record.',
    startReview: 'Review the full unit', backHome: 'Back to learning path',
    stepDone: 'Done', stepCurrent: 'Now', stepNext: 'Next', stepLocked: 'Complete the earlier lesson to unlock this step.',
    retryNote: 'Take your time. Read the explanation, then try again. There is no penalty for getting an answer wrong.',
    continueHint: 'You can continue now and come back to practise this skill later.',
    quizQuestion: 'Practice question', allComplete: 'All lessons visited',
  },
  ta: {
    back: 'கற்றல் பாதை', unit: 'பகுதி', path: 'உங்கள் கற்றல் பாதை', lesson: 'பாடம்', of: '/', checkpoint: 'பகுதி மதிப்பீடு',
    quickCheck: 'சிறிய பயிற்சி', question: 'பாதுகாப்பான தேர்வைச் செய்யுங்கள்', choose: 'நிஜ வாழ்க்கையில் நீங்கள் பயன்படுத்த வேண்டிய பதிலைத் தேர்ந்தெடுக்கவும்.',
    correct: 'இது பாதுகாப்பான தேர்வு!', wrong: 'கற்றுக்கொள்ள இது ஒரு நல்ல வாய்ப்பு.', correctExplanation: 'பாதுகாப்பான செயலை நீங்கள் அடையாளம் கண்டீர்கள். இந்தப் பழக்கத்தை நிஜ வாழ்க்கையிலும் பின்பற்றுங்கள்.',
    tryAgain: 'மீண்டும் முயற்சி செய்யுங்கள்', continueAnyway: 'தொடர்ந்து பின்னர் மீண்டும் பயிற்சி செய்யுங்கள்', continue: 'பாடத்தைத் தொடருங்கள்', next: 'அடுத்த பாடம்',
    remember: 'இதை நினைவில் கொள்ளுங்கள்', why: 'இது ஏன் முக்கியம்', reward: 'பாடத்திற்கான வெகுமதி', xp: 'XP', noPressure: 'தவறுகள் கற்றலின் ஒரு பகுதி. உயிர்களையோ முன்னேற்றத்தையோ இழக்க மாட்டீர்கள்.',
    progress: 'பகுதி முன்னேற்றம்', complete: 'பகுதி முடிந்தது!', passed: 'நீங்கள் பாதுகாப்பான பழக்கங்களை வளர்த்துக்கொள்கிறீர்கள்.', notPassed: 'சில கருத்துகளை மீண்டும் பார்க்கலாம்.',
    resultScore: 'பாதுகாப்பான பதில்கள் நினைவில் உள்ளன', required: 'தேர்ச்சி பெறத் தேவையான பதில்கள்', earned: 'பெற்ற XP', review: 'ஒரு பாடத்தை மீண்டும் பாருங்கள்', reviewMissed: 'இந்தப் பாடங்களை வலுப்படுத்துங்கள்',
    allChecks: 'அனைத்து பாடப் பயிற்சிகளும்', passedUnit: 'பகுதி தேர்ச்சி', notYet: 'இன்னும் தேர்ச்சி பெறவில்லை',
    oldProgress: 'புதிய பயிற்சிகள் சேர்க்கப்படுவதற்கு முன்பே இந்தப் பகுதியை முடித்துள்ளீர்கள். புதிய பயிற்சிப் பதிவை உருவாக்க பாடங்களை மீண்டும் பாருங்கள்.',
    startReview: 'முழுப் பகுதியையும் மீண்டும் பாருங்கள்', backHome: 'கற்றல் பாதைக்குத் திரும்புங்கள்',
    stepDone: 'முடிந்தது', stepCurrent: 'இப்போது', stepNext: 'அடுத்து', stepLocked: 'இந்தப் படியைத் திறக்க முந்தைய பாடத்தை முடிக்கவும்.',
    retryNote: 'நிதானமாகச் செய்யுங்கள். விளக்கத்தைப் படித்துவிட்டு மீண்டும் முயற்சி செய்யுங்கள். தவறான பதிலுக்கு தண்டனை இல்லை.',
    continueHint: 'இப்போது தொடரலாம். இந்தத் திறனைப் பின்னர் மீண்டும் பயிற்சி செய்யலாம்.',
    quizQuestion: 'பயிற்சிக் கேள்வி', allComplete: 'அனைத்து பாடங்களும் பார்க்கப்பட்டன',
  },
}

function getText(item, language) {
  return item?.[language] ?? item?.en ?? item
}

function getUnitProgress(checks, lessonCount) {
  const entries = Object.values(checks || {})
  return {
    checked: entries.length,
    correct: entries.filter((entry) => entry?.correct).length,
    complete: entries.length >= lessonCount,
  }
}

function LessonNode({ index, title, state, onClick, disabled, label }) {
  return (
    <button
      type="button"
      className={`learn-node learn-node-${state}`}
      onClick={onClick}
      disabled={disabled}
      aria-current={state === 'current' ? 'step' : undefined}
      aria-label={`${label} ${index + 1}: ${title}`}
      title={title}
    >
      <span className="learn-node-number">{state === 'done' ? '✓' : index + 1}</span>
      <span className="learn-node-title">{title}</span>
    </button>
  )
}

export default function Mission() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const requestedLesson = Number(searchParams.get('lesson'))
  const { i18n, t } = useTranslation()
  const { user } = useAuth()
  const language = i18n.resolvedLanguage?.startsWith('ta') ? 'ta' : 'en'
  const ui = UI[language]
  const mission = MISSIONS.find((item) => item.id === id)
  const { missions, profile, markLesson, finishQuiz } = useProgress()
  const lessonCount = mission?.lessons.length ?? 0
  const progress = missions[id]
  const reachable = Math.min(progress?.lessons_done ?? 0, lessonCount)
  const [step, setStep] = useState(() => Number.isInteger(requestedLesson) && searchParams.has('lesson') && requestedLesson >= 0 && requestedLesson < lessonCount ? requestedLesson : Math.min(missions[id]?.lessons_done ?? 0, lessonCount))
  const [picked, setPicked] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [busy, setBusy] = useState(false)
  const [checks, setChecks] = useState(() => readPracticeData(user?.id).lessonChecks[id] || {})
  const [lastReward, setLastReward] = useState(null)

  useEffect(() => {
    const validRequestedLesson = searchParams.has('lesson') && Number.isInteger(requestedLesson) && requestedLesson >= 0 && requestedLesson < lessonCount
    setStep(validRequestedLesson ? requestedLesson : Math.min(missions[id]?.lessons_done ?? 0, lessonCount))
    setChecks(readPracticeData(user?.id).lessonChecks[id] || {})
    setPicked(null)
    setRetryCount(0)
  }, [id, user?.id, lessonCount, searchParams, requestedLesson])

  useEffect(() => {
    setPicked(null)
    setRetryCount(0)
  }, [step])

  if (!mission) return <Navigate to="/" replace />

  const lesson = mission.lessons[step]
  const lessonContent = lesson ? getText(lesson, language) : null
  const check = mission.quiz[step] ? getText(mission.quiz[step], language) : null
  const mastery = getUnitProgress(checks, lessonCount)
  const isCheckpoint = step >= lessonCount
  const passed = Boolean(progress?.completed)
  const hasLegacyCompletion = passed && mastery.checked === 0
  const score = mastery.correct
  const reviewIndices = mission.lessons
    .map((_, index) => index)
    .filter((index) => !checks[index]?.correct)
  const currentQuestionCorrect = picked !== null && picked === mission.quiz[step]?.answer
  const unitTitle = t(`missions.${mission.id}.title`, { defaultValue: mission.title })

  const selectStep = (index) => {
    if (index > reachable && !passed) return
    setStep(index)
  }

  const continueLesson = async () => {
    if (picked === null || busy) return
    setBusy(true)
    const isCorrect = currentQuestionCorrect
    const updatedChecks = recordLessonCheck(user?.id, id, step, {
      correct: isCorrect,
      attempts: retryCount + 1,
      selected: picked,
    })
    const nextChecks = updatedChecks[id] || { ...checks, [step]: { correct: isCorrect, attempts: retryCount + 1 } }
    setChecks(nextChecks)

    const saved = await markLesson(id, step, isCorrect)
    if (!saved) {
      setBusy(false)
      return
    }

    const alreadyUnlocked = reachable >= lessonCount || passed
    const isLastLesson = step === lessonCount - 1
    if (alreadyUnlocked || isLastLesson) {
      const correctCount = mission.lessons.reduce(
        (count, _, index) => count + (nextChecks[index]?.correct ? 1 : 0),
        0,
      )
      const result = await finishQuiz(id, correctCount, lessonCount)
      setLastReward(result)
      setStep(lessonCount)
    } else {
      setStep(step + 1)
    }
    setBusy(false)
  }

  const retryQuestion = () => {
    setRetryCount((count) => count + 1)
    setPicked(null)
  }

  const startReview = () => {
    const firstMissed = reviewIndices[0]
    setStep(firstMissed ?? 0)
  }

  const startFullReview = () => setStep(0)

  return (
    <div className="mission-page learn-experience">
      <div className="learn-topline">
        <Link to="/" className="learn-back"><span aria-hidden="true">←</span> {ui.back}</Link>
        <div className="learn-top-pills">
          <span className="learn-top-pill">🔥 {profile.streak || 0}</span>
          <span className="learn-top-pill">⭐ {profile.xp || 0} XP</span>
        </div>
      </div>

      <section className="learn-unit-header">
        <div className="learn-unit-icon">{mission.icon}</div>
        <div className="learn-unit-copy">
          <p className="eyebrow">{ui.unit} {String(MISSIONS.indexOf(mission) + 1).padStart(2, '0')} · {ui.path}</p>
          <h1>{unitTitle}</h1>
          <p>{t(`missions.${mission.id}.summary`, { defaultValue: mission.summary })}</p>
        </div>
        <div className="learn-unit-medal" aria-label={passed ? ui.passed : ui.checkpoint}>{passed ? mission.badge.icon : '✦'}</div>
      </section>

      <section className="learn-path-card" aria-label={ui.progress}>
        <div className="learn-path-heading">
          <div><p className="eyebrow">{ui.progress}</p><strong>{Math.min(reachable, lessonCount)} / {lessonCount} {language === 'ta' ? 'பாடங்கள்' : 'lessons'}</strong></div>
          <span>{Math.round((Math.min(reachable, lessonCount) / lessonCount) * 100)}%</span>
        </div>
        <div className="learn-path-track"><span style={{ width: `${(Math.min(reachable, lessonCount) / lessonCount) * 100}%` }} /></div>
        <div className="learn-node-path">
          {mission.lessons.map((item, index) => {
            const itemText = getText(item, language)
            const state = index === step ? 'current' : index < reachable ? 'done' : 'upcoming'
            const disabled = index > reachable && !passed
            return <LessonNode key={`${mission.id}-${index}`} index={index} title={itemText.title} label={ui.lesson} state={state} disabled={disabled} onClick={() => selectStep(index)} />
          })}
          <button type="button" className={`learn-checkpoint-node${isCheckpoint ? ' active' : ''}${passed ? ' passed' : ''}`} onClick={() => selectStep(lessonCount)} disabled={reachable < lessonCount && !passed}>
            <span>{passed ? '★' : '🏁'}</span><small>{ui.checkpoint}</small>
          </button>
        </div>
      </section>

      {!isCheckpoint && lessonContent && check && (
        <div className="learn-layout">
          <main className="learn-main-column">
            <section className="learn-lesson-card">
              <div className="learn-card-topline"><span className="learn-card-label">{ui.lesson} {step + 1} {ui.of} {lessonCount}</span><span className="learn-xp-tag">+10 {ui.xp}</span></div>
              <div className="learn-lesson-title-row"><span className="learn-lesson-illustration">{mission.icon}</span><div><p className="eyebrow">{language === 'ta' ? 'இன்றைய திறன்' : 'TODAY’S SKILL'}</p><h2>{lessonContent.title}</h2></div></div>
              <div className="learn-story-blocks">
                {lessonContent.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              <div className="learn-remember-card"><span className="learn-remember-icon">✓</span><div><strong>{ui.remember}</strong><p>{lessonContent.remember}</p></div></div>
            </section>

            <section className="learn-practice-card">
              <div className="learn-practice-heading"><span className="learn-practice-icon">✦</span><div><p className="eyebrow">{ui.quickCheck}</p><h2>{ui.question}</h2><p>{ui.choose}</p></div></div>
              <div className="learn-question-count">{ui.quizQuestion} {step + 1} {ui.of} {lessonCount}</div>
              <h3 className="learn-question-text">{check.q}</h3>
              <div className="learn-answer-list">
                {check.options.map((option, index) => {
                  const selected = picked === index
                  const correctOption = index === mission.quiz[step].answer
                  const showCorrect = picked !== null && correctOption
                  const showWrong = picked !== null && selected && !correctOption
                  return (
                    <button
                      type="button"
                      key={`${step}-${index}`}
                      className={`learn-answer-option${selected ? ' selected' : ''}${showCorrect ? ' answer-correct' : ''}${showWrong ? ' answer-wrong' : ''}`}
                      onClick={() => setPicked(index)}
                      disabled={picked !== null || busy}
                    >
                      <span className="learn-answer-letter">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                      {showCorrect && <span className="learn-answer-state">✓</span>}
                      {showWrong && <span className="learn-answer-state">×</span>}
                    </button>
                  )
                })}
              </div>

              {picked !== null && (
                <div className={`learn-feedback${currentQuestionCorrect ? ' feedback-correct' : ' feedback-try'}`} role="status" aria-live="polite">
                  <div className="learn-feedback-mark">{currentQuestionCorrect ? '✓' : '↻'}</div>
                  <div><strong>{currentQuestionCorrect ? ui.correct : ui.wrong}</strong><p>{check.why}</p></div>
                </div>
              )}

              <div className="learn-practice-actions">
                <span>{picked === null ? ui.retryNote : currentQuestionCorrect ? ui.correctExplanation : ui.continueHint}</span>
                {picked !== null && (
                  <div className="learn-practice-buttons">
                    {!currentQuestionCorrect && <button type="button" className="btn btn-outline" onClick={retryQuestion} disabled={busy}>{ui.tryAgain}</button>}
                    <button type="button" className="btn" onClick={continueLesson} disabled={busy}>{busy ? '…' : !currentQuestionCorrect ? ui.continueAnyway : step === lessonCount - 1 ? ui.checkpoint : ui.next}</button>
                  </div>
                )}
              </div>
            </section>
          </main>

          <aside className="learn-side-column">
            <section className="learn-side-card learn-reward-card"><div className="learn-side-icon">⭐</div><p className="eyebrow">{ui.reward}</p><strong>+10 {ui.xp}</strong><span>{language === 'ta' ? 'பாடத்தை முடிக்கும்போது' : 'when you complete this lesson'}</span><div className="learn-practice-bonus">+5 XP <small>{language === 'ta' ? 'சரியான பயிற்சிக்கு' : 'for a correct practice answer'}</small></div></section>
            <section className="learn-side-card"><p className="eyebrow">{ui.why}</p><h3>{language === 'ta' ? 'அறிவை நிஜ வாழ்க்கையில் பயன்படுத்துங்கள்' : 'Turn knowledge into a habit'}</h3><p>{lessonContent.remember}</p></section>
            <section className="learn-side-note"><span>💚</span><p>{ui.noPressure}</p></section>
            {lastReward && <section className="learn-side-card learn-last-reward"><p className="eyebrow">{ui.earned}</p><strong>+{lastReward.gain + lastReward.bonus} XP</strong></section>}
          </aside>
        </div>
      )}

      {isCheckpoint && (
        <section className="learn-checkpoint-card">
          <div className={`learn-checkpoint-hero${passed ? ' checkpoint-passed' : ''}`}>
            <div className="learn-checkpoint-symbol">{passed ? '🏆' : '🧭'}</div>
            <p className="eyebrow">{ui.checkpoint}</p>
            <h2>{passed ? ui.complete : ui.notPassed}</h2>
            <p>{passed ? ui.passed : ui.notPassed}</p>
            {hasLegacyCompletion && <p className="learn-legacy-note">{ui.oldProgress}</p>}
            {!hasLegacyCompletion && mastery.checked > 0 && <div className="learn-checkpoint-score"><strong>{score}/{lessonCount}</strong><span>{ui.resultScore}</span></div>}
            {lastReward && lastReward.gain + lastReward.bonus > 0 && <span className="learn-reward-earned">+{lastReward.gain + lastReward.bonus} XP {ui.earned}</span>}
          </div>

          <div className="learn-checkpoint-body">
            <div className="learn-review-heading"><div><p className="eyebrow">{ui.allChecks}</p><h3>{ui.reviewMissed}</h3></div><span className="learn-check-total">{mastery.correct}/{lessonCount}</span></div>
            <div className="learn-review-list">
              {mission.lessons.map((item, index) => {
                const itemText = getText(item, language)
                const answer = checks[index]
                const state = answer?.correct ? 'review-correct' : answer ? 'review-missed' : 'review-empty'
                return (
                  <div className="learn-review-row" key={`review-${index}`}>
                    <span className={`learn-review-mark ${state}`}>{answer?.correct ? '✓' : answer ? '↻' : '·'}</span>
                    <div><strong>{itemText.title}</strong><small>{answer?.correct ? ui.passedUnit : answer ? ui.notYet : ui.stepNext}</small></div>
                    <button type="button" className="learn-review-button" onClick={() => selectStep(index)}>{ui.review} →</button>
                  </div>
                )
              })}
            </div>
            <div className="learn-checkpoint-actions">
              {reviewIndices.length > 0 && <button type="button" className="btn" onClick={startReview}>{ui.reviewMissed}</button>}
              <button type="button" className="btn btn-outline" onClick={startFullReview}>{ui.startReview}</button>
              <Link to="/" className="btn-link">{ui.backHome} →</Link>
            </div>
            <p className="learn-pass-rule">{ui.required}: {PASS_MARK}/{lessonCount}</p>
          </div>
        </section>
      )}
    </div>
  )
}
