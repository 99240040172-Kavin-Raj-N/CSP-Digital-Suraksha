import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { MISSIONS } from '../data/missions'
import { PRETEST_QUESTIONS } from '../data/pretest'

const UI = {
  en: {
    title: 'Look how far you have come',
    intro: 'You have completed all six missions. Answer these questions again to check what you have learned.',
    question: 'Question',
    of: 'of',
    previous: 'Previous',
    next: 'Next question',
    submit: 'Submit my answers',
    choose: 'Please select an answer before continuing.',
    incomplete: 'Please answer all questions before submitting.',
    saving: 'Saving your answers...',
    error: 'We could not save your answers. Please try again.',
    loadError: 'We could not load your post-test result. Please refresh the page.',
    completed: 'Post-test completed!',
    score: 'Your score',
    message: 'Your final assessment has been saved. Thank you for completing Digital Suraksha.',
    continue: 'Back to your dashboard',
    loading: 'Checking your post-test...',
    comparison: 'Compared with your pre-test',
    improved: (amount) => `You answered ${amount} more question${amount === 1 ? '' : 's'} correctly than in your pre-test.`,
    same: 'You matched your pre-test score.',
    lower: (amount) => `You answered ${amount} fewer question${amount === 1 ? '' : 's'} correctly than in your pre-test. You can revisit the missions whenever you like.`,
    finished: 'Your result is saved. You can revisit it from the dashboard.',
  },
  ta: {
    title: 'நீங்கள் எவ்வளவு முன்னேறியுள்ளீர்கள் என்பதைப் பாருங்கள்',
    intro: 'ஆறு பயிற்சிகளையும் முடித்துவிட்டீர்கள். நீங்கள் கற்றுக்கொண்டவற்றைச் சரிபார்க்க இந்தக் கேள்விகளுக்கு மீண்டும் பதிலளிக்கவும்.',
    question: 'கேள்வி',
    of: '/',
    previous: 'முந்தைய கேள்வி',
    next: 'அடுத்த கேள்வி',
    submit: 'எனது பதில்களைச் சமர்ப்பிக்கவும்',
    choose: 'தொடர்வதற்கு முன் ஒரு பதிலைத் தேர்ந்தெடுக்கவும்.',
    incomplete: 'சமர்ப்பிப்பதற்கு முன் அனைத்து கேள்விகளுக்கும் பதிலளிக்கவும்.',
    saving: 'உங்கள் பதில்கள் சேமிக்கப்படுகின்றன...',
    error: 'உங்கள் பதில்களைச் சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    loadError: 'பிந்தைய தேர்வு முடிவை ஏற்ற முடியவில்லை. பக்கத்தைப் புதுப்பிக்கவும்.',
    completed: 'பிந்தைய தேர்வு முடிந்தது!',
    score: 'உங்கள் மதிப்பெண்',
    message: 'உங்கள் இறுதி மதிப்பீடு சேமிக்கப்பட்டது. Digital Suraksha-வை முடித்ததற்கு நன்றி.',
    continue: 'முகப்புப் பக்கத்திற்குத் திரும்பவும்',
    loading: 'உங்கள் பிந்தைய தேர்வு சரிபார்க்கப்படுகிறது...',
    comparison: 'முன்தேர்வுடன் ஒப்பிடுகையில்',
    improved: (amount) => `முன்தேர்வை விட ${amount} கேள்விகளுக்கு அதிகமாகச் சரியாகப் பதிலளித்துள்ளீர்கள்.`,
    same: 'முன்தேர்வின் அதே மதிப்பெண்ணைப் பெற்றுள்ளீர்கள்.',
    lower: (amount) => `முன்தேர்வை விட ${amount} கேள்விகளுக்கு குறைவாகச் சரியாகப் பதிலளித்துள்ளீர்கள். விரும்பினால் பயிற்சிகளை மீண்டும் பார்க்கலாம்.`,
    finished: 'உங்கள் முடிவு சேமிக்கப்பட்டுள்ளது. முகப்புப் பக்கத்திலிருந்து மீண்டும் பார்க்கலாம்.',
    notReady: 'பிந்தைய தேர்வைத் திறக்க ஆறு பயிற்சிகளையும் முடிக்கவும்.',
  },
}

export default function PostTest() {
  const { user } = useAuth()
  const { i18n } = useTranslation()
  const { missions, progressLoading } = useProgress()
  const language = i18n.language?.startsWith('ta') ? 'ta' : 'en'
  const ui = UI[language]
  const allMissionsCompleted =
  !progressLoading &&
  MISSIONS.every(
    (mission) => missions[mission.id]?.completed
  )

  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [savedResult, setSavedResult] = useState(null)
  const [preScore, setPreScore] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true

    async function loadAssessments() {
      if (progressLoading) return

      if (!allMissionsCompleted) {
        setLoading(false)
        return
      }

      setLoading(true)
      const [post, pre] = await Promise.all([
        supabase
          .from('assessment_results')
          .select('id, score, total_questions')
          .eq('user_id', user.id)
          .eq('assessment_type', 'post')
          .maybeSingle(),
        supabase
          .from('assessment_results')
          .select('score')
          .eq('user_id', user.id)
          .eq('assessment_type', 'pre')
          .maybeSingle(),
      ])

      if (!live) return

      if (post.error || pre.error) {
        setError(ui.loadError)
      } else {
        setSavedResult(post.data)
        setPreScore(pre.data?.score ?? null)
      }

      setLoading(false)
    }

    loadAssessments()
    return () => { live = false }
  }, [user.id, allMissionsCompleted, progressLoading])

  const question = PRETEST_QUESTIONS[questionIndex]
  const questionText = question?.[language] ?? question?.en
  const lastQuestion = questionIndex === PRETEST_QUESTIONS.length - 1

  const selectAnswer = (optionIndex) => {
    setAnswers((previous) => ({ ...previous, [question.id]: optionIndex }))
    setError('')
  }

  const submitTest = async () => {
    if (Object.keys(answers).length !== PRETEST_QUESTIONS.length) {
      setError(ui.incomplete)
      return
    }

    setBusy(true)
    setError('')

    const correct = PRETEST_QUESTIONS.filter((item) => answers[item.id] === item.answer).length
    const { data, error: saveError } = await supabase
      .from('assessment_results')
      .insert({
        user_id: user.id,
        assessment_type: 'post',
        score: correct,
        total_questions: PRETEST_QUESTIONS.length,
        answers,
      })
      .select('id, score, total_questions')
      .single()

    setBusy(false)

    if (saveError) {
      setError(ui.error)
      return
    }

    setSavedResult(data)
  }
  
  if (progressLoading) {
  return <p className="center-msg">Loading your progress...</p>
}

  if (!allMissionsCompleted) {
    return <Navigate to="/" replace />
  }

  if (loading) {
    return <p className="center-msg">{ui.loading}</p>
  }

  if (error && !savedResult && Object.keys(answers).length === 0) {
    return (
      <main className="pretest-page">
        <section className="pretest-card pretest-complete">
          <p className="pretest-label">DIGITAL SURAKSHA</p>
          <h1>{language === 'ta' ? 'முடிவை ஏற்ற முடியவில்லை' : 'Unable to load your result'}</h1>
          <p className="pretest-complete-intro" role="alert">{error}</p>
          <Link className="btn pretest-continue" to="/">{ui.continue} →</Link>
        </section>
      </main>
    )
  }

  if (savedResult) {
    const scoreDifference = preScore === null ? null : savedResult.score - preScore
    const comparisonText = scoreDifference === null
      ? null
      : scoreDifference > 0
        ? ui.improved(scoreDifference)
        : scoreDifference === 0
          ? ui.same
          : ui.lower(Math.abs(scoreDifference))

    return (
      <main className="pretest-page">
        <section className="pretest-card pretest-complete">
          <div className="completion-icon">✓</div>
          <p className="pretest-label">DIGITAL SURAKSHA</p>
          <h1>{ui.completed}</h1>
          <p className="pretest-complete-intro">{ui.message}</p>
          <div className="pretest-score-panel">
            <p>{ui.score}</p>
            <div className="pretest-score-value">
              {savedResult.score}
              <span> / {savedResult.total_questions || PRETEST_QUESTIONS.length}</span>
            </div>
            <p className="pretest-score-caption">{language === 'ta' ? 'உங்கள் இறுதி அறிவு மதிப்பீடு' : 'Your final knowledge assessment'}</p>
          </div>
          {comparisonText && (
            <div className="posttest-comparison">
              <strong>{ui.comparison}</strong>
              <p>{comparisonText}</p>
              <small>{ui.finished}</small>
            </div>
          )}
          {!comparisonText && <p className="pretest-complete-intro">{ui.finished}</p>}
          <Link className="btn pretest-continue" to="/">{ui.continue} →</Link>
        </section>
      </main>
    )
  }

  const completedCount = Object.keys(answers).length

  return (
    <main className="pretest-page">
      <div className="pretest-language-toggle" aria-label="Choose language">
        <button
          type="button"
          className="btn-quiet"
          onClick={() => i18n.changeLanguage('en')}
          aria-pressed={language === 'en'}
        >
          English
        </button>
        <button
          type="button"
          className="btn-quiet"
          onClick={() => i18n.changeLanguage('ta')}
          aria-pressed={language === 'ta'}
        >
          தமிழ்
        </button>
      </div>

      <header className="pretest-header">
        <p className="pretest-label">DIGITAL SURAKSHA · FINAL ASSESSMENT</p>
        <h1>{ui.title}</h1>
        <p className="lead">{ui.intro}</p>
      </header>

      <section className="card pretest-card">
        <div className="pretest-progress">
          <div className="small">
            <span>{ui.question} {questionIndex + 1} {ui.of} {PRETEST_QUESTIONS.length}</span>
            <span>{completedCount}/{PRETEST_QUESTIONS.length} {language === 'ta' ? 'பதிலளிக்கப்பட்டது' : 'answered'}</span>
          </div>
          <div className="pretest-progress-track">
            <span style={{ width: `${(completedCount / PRETEST_QUESTIONS.length) * 100}%` }} />
          </div>
        </div>

        <h2 className="pretest-question">{questionText.question}</h2>
        <div className="opts">
          {questionText.options.map((option, index) => (
            <button
              type="button"
              className={`opt${answers[question.id] === index ? ' selected' : ''}`}
              key={`${question.id}-${index}`}
              onClick={() => selectAnswer(index)}
              aria-pressed={answers[question.id] === index}
            >
              <span>{String.fromCharCode(65 + index)}.</span>
              {option}
            </button>
          ))}
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
        {busy && <p className="small" role="status">{ui.saving}</p>}

        <div className="row pretest-actions">
          <button
            className="btn-outline"
            type="button"
            onClick={() => { setQuestionIndex((value) => value - 1); setError('') }}
            disabled={questionIndex === 0 || busy}
          >
            ← {ui.previous}
          </button>

          {lastQuestion ? (
            <button className="btn" type="button" onClick={submitTest} disabled={busy}>
              {busy ? ui.saving : ui.submit}
            </button>
          ) : (
            <button
              className="btn"
              type="button"
              onClick={() => {
                if (answers[question.id] === undefined) {
                  setError(ui.choose)
                  return
                }
                setQuestionIndex((value) => value + 1)
                setError('')
              }}
              disabled={busy}
            >
              {ui.next} →
            </button>
          )}
        </div>
      </section>
    </main>
  )
}
