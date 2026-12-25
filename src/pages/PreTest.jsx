
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { PRETEST_QUESTIONS } from '../data/pretest'

const UI = {
  en: {
    title: 'Before we begin',
    intro: 'Answer these questions to help us understand what you already know.',
    question: 'Question',
    of: 'of',
    previous: 'Previous',
    next: 'Next question',
    submit: 'Submit my answers',
    choose: 'Please select an answer before continuing.',
    incomplete: 'Please answer all questions before submitting.',
    saving: 'Saving your answers...',
    error: 'We could not save your answers. Please try again.',
    completed: 'Pre-test completed!',
    score: 'Your score',
    message: 'Your answers have been saved. You can now start learning.',
    continue: 'Continue to Digital Suraksha',
    loading: 'Loading your pre-test...',
  },
  ta: {
    title: 'தொடங்குவதற்கு முன்',
    intro: 'உங்களுக்கு ஏற்கனவே தெரிந்தவற்றைப் புரிந்துகொள்ள இந்தக் கேள்விகளுக்குப் பதிலளிக்கவும்.',
    question: 'கேள்வி',
    of: '/',
    previous: 'முந்தைய கேள்வி',
    next: 'அடுத்த கேள்வி',
    submit: 'எனது பதில்களைச் சமர்ப்பிக்கவும்',
    choose: 'தொடர்வதற்கு முன் ஒரு பதிலைத் தேர்ந்தெடுக்கவும்.',
    incomplete: 'சமர்ப்பிப்பதற்கு முன் அனைத்து கேள்விகளுக்கும் பதிலளிக்கவும்.',
    saving: 'உங்கள் பதில்கள் சேமிக்கப்படுகின்றன...',
    error: 'உங்கள் பதில்களைச் சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    completed: 'முன்தேர்வு முடிந்தது!',
    score: 'உங்கள் மதிப்பெண்',
    message: 'உங்கள் பதில்கள் சேமிக்கப்பட்டுவிட்டன. இப்போது கற்றலைத் தொடங்கலாம்.',
    continue: 'Digital Suraksha-க்குச் செல்லவும்',
    loading: 'முன்தேர்வு ஏற்றப்படுகிறது...',
  },
}

export default function PreTest() {
    
  const { user } = useAuth()
  const { i18n } = useTranslation()

  const language = i18n.language?.startsWith('ta') ? 'ta' : 'en'
  const ui = UI[language]

  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true

    async function checkExistingTest() {
      const { data, error: fetchError } = await supabase
        .from('assessment_results')
        .select('id, score')
        .eq('user_id', user.id)
        .eq('assessment_type', 'pre')
        .maybeSingle()

      if (!live) return

      if (fetchError) {
        setError(ui.error)
      } else if (data) {
  setScore(data.score)
  setCompleted(true)
}

      setLoading(false)
    }

    checkExistingTest()

    return () => {
      live = false
    }
  }, [user.id])

  const question = PRETEST_QUESTIONS[questionIndex]
  const questionText = question?.[language] ?? question?.en
  const lastQuestion = questionIndex === PRETEST_QUESTIONS.length - 1

  const selectAnswer = (optionIndex) => {
  setAnswers((previous) => ({
    ...previous,
    [question.id]: optionIndex,
  }))

  setError('')
}

  const submitTest = async () => {
    if (Object.keys(answers).length !== PRETEST_QUESTIONS.length) {
      setError(ui.incomplete)
      return
    }

    setBusy(true)
    setError('')

    const correct = PRETEST_QUESTIONS.filter(
      (q) => answers[q.id] === q.answer
    ).length

    const { error: saveError } = await supabase
      .from('assessment_results')
      .insert({
        user_id: user.id,
        assessment_type: 'pre',
        score: correct,
        total_questions: PRETEST_QUESTIONS.length,
        answers,
      })

    setBusy(false)

    if (saveError) {
      setError(ui.error)
      return
    }

    setScore(correct)
    setCompleted(true)
  }

  if (loading) {
    return <p className="center-msg">{ui.loading}</p>
  }

  
if (completed) {
  return (
    <main className="pretest-page">
      <section className="pretest-card pretest-complete">
        <div className="completion-icon">✓</div>

        <p className="pretest-label">DIGITAL SURAKSHA</p>

        <h1>{ui.completed}</h1>

        <p className="pretest-complete-intro">
          {ui.message}
        </p>

        <div className="pretest-score-panel">
          <p>{ui.score}</p>

          <div className="pretest-score-value">
            {score}
            <span> / {PRETEST_QUESTIONS.length}</span>
          </div>

          <p className="pretest-score-caption">
            {language === 'ta'
              ? 'உங்கள் ஆரம்ப நிலை மதிப்பீடு'
              : 'Your starting knowledge assessment'}
          </p>
        </div>

        <Link className="btn pretest-continue" to="/">
          {ui.continue} →
        </Link>
      </section>
    </main>
  )
}


  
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
        <p className="pretest-label">DIGITAL SURAKSHA</p>
        <h1>{ui.title}</h1>
        <p className="lead">{ui.intro}</p>
      </header>

      <section className="card pretest-card">
        <div className="pretest-progress">
          <p className="small">
            {ui.question} {questionIndex + 1} {ui.of}{' '}
            {PRETEST_QUESTIONS.length}
          </p>

          <div className="pretest-progress-track">
            <span
              style={{
                width: `${((questionIndex + 1) / PRETEST_QUESTIONS.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <h2 className="pretest-question">
          {questionText.question}
        </h2>

        <div className="opts">
          {questionText.options.map((option, index) => (
            <button
              key={index}
              type="button"
              className={
  'opt ' +
  (answers[question.id] === index ? 'selected' : '')
            }
              onClick={() => selectAnswer(index)}
              disabled={busy}
              aria-pressed={answers[question.id] === index}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="row pretest-actions">
          {questionIndex > 0 && (
  <button
    type="button"
    className="btn-quiet"
    onClick={() => setQuestionIndex((i) => i - 1)}
    disabled={busy}
  >
    {ui.previous}
  </button>
)}

          {!lastQuestion ? (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (answers[question.id] === undefined) {
                  setError(ui.choose)
                  return
                }

                setError('')
                setQuestionIndex((i) => i + 1)
              }}
              disabled={busy}
            >
              {ui.next}
            </button>
          ) : (
            <button
              type="button"
              className="btn"
              onClick={submitTest}
              disabled={busy}
            >
              {busy ? ui.saving : ui.submit}
            </button>
          )}
        </div>

        {error && (
          <p className="note warn" role="alert">
            {error}
          </p>
        )}
      </section>
    </main>
  )

}
