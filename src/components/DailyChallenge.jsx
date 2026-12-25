import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { DAILY_CHALLENGES } from '../data/scenarios'
import { getLocalDateKey, readPracticeData, recordDailyChallenge } from '../lib/practiceStorage'

function getChallengeForToday() {
  const date = getLocalDateKey()
  const seed = date.split('-').join('').split('').reduce((sum, digit) => sum + Number(digit), 0)
  return { date, challenge: DAILY_CHALLENGES[seed % DAILY_CHALLENGES.length] }
}

export default function DailyChallenge() {
  const { i18n } = useTranslation()
  const { user } = useAuth()
  const { awardActivity } = useProgress()
  const language = i18n.resolvedLanguage?.startsWith('ta') ? 'ta' : 'en'
  const { date, challenge } = useMemo(getChallengeForToday, [])
  const [saved, setSaved] = useState(() => {
    const answer = readPracticeData(user?.id).challenge
    return answer?.date === date ? answer : null
  })
  const [selected, setSelected] = useState(null)
  const copy = challenge[language]

  const answer = (index) => {
    if (saved || selected !== null) return
    setSelected(index)
    const record = { selected: index, correct: index === copy.answer, challengeId: challenge.id }
    const stored = recordDailyChallenge(user?.id, date, record)
    setSaved({ date, ...record })
    if (stored) awardActivity(5)
  }

  const completed = saved?.date === date
  const picked = completed ? saved.selected : selected

  return (
    <section className="daily-challenge-card" aria-labelledby="daily-challenge-title">
      <div className="daily-challenge-head">
        <div className="daily-challenge-mark" aria-hidden="true">✦</div>
        <div>
          <p className="eyebrow">{language === 'ta' ? 'இன்றைய சிறிய சவால்' : 'A LITTLE PRACTICE, EVERY DAY'}</p>
          <h2 id="daily-challenge-title">{language === 'ta' ? 'இன்றைய பாதுகாப்புச் சவால்' : 'Daily safety check'}</h2>
        </div>
        <span className="daily-date">{language === 'ta' ? 'இன்று' : 'TODAY'}</span>
      </div>
      <p className="daily-question">{copy.question}</p>
      <div className="daily-options">
        {copy.options.map((option, index) => {
          const isCorrect = index === copy.answer
          const isPicked = picked === index
          const stateClass = !completed ? '' : isCorrect ? 'daily-option-correct' : isPicked ? 'daily-option-wrong' : 'daily-option-muted'
          return (
            <button
              type="button"
              key={option}
              className={`daily-option ${stateClass}`}
              onClick={() => answer(index)}
              disabled={completed || selected !== null}
            >
              <span className="daily-option-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
              {completed && isCorrect && <span className="daily-option-mark" aria-label="Correct">✓</span>}
              {completed && isPicked && !isCorrect && <span className="daily-option-mark" aria-label="Selected">×</span>}
            </button>
          )
        })}
      </div>
      {completed && (
        <div className={`daily-feedback ${saved.correct ? 'is-correct' : 'is-incorrect'}`} role="status">
          <strong>{saved.correct ? (language === 'ta' ? 'சரியான பதில்!' : 'That’s right!') : (language === 'ta' ? 'இதிலிருந்து கற்றுக்கொள்ளுங்கள்' : 'A useful thing to remember')}</strong>
          <p>{copy.why}</p>
        </div>
      )}
      <div className="daily-challenge-foot">
        <span>{completed ? (language === 'ta' ? 'இன்றைய சவால் முடிந்தது · +5 XP' : 'Daily challenge complete · +5 XP') : (language === 'ta' ? 'ஒரு பதிலைத் தேர்ந்தெடுக்கவும் · +5 XP' : 'Choose one answer · earn 5 XP')}</span>
        <span className="daily-status-dot" aria-hidden="true" />
      </div>
    </section>
  )
}
