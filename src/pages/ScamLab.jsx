import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { SCAM_SCENARIOS } from '../data/scenarios'
import { practiceEventName, readPracticeData, recordScenarioResult } from '../lib/practiceStorage'

const COPY = {
  en: {
    eyebrow: 'PRACTISE IN A SAFE SPACE', title: 'Scam Lab', intro: 'Explore realistic situations, make a decision, and learn the signals that help you stay safe. These are simulations — no real messages or payments are involved.',
    choose: 'Choose a simulation', chooseHint: 'Each scenario takes about 2–3 minutes.', all: 'All scenarios', bank: 'Banking', upi: 'UPI', calls: 'Calls', messages: 'Messages', attempts: 'attempts', best: 'Best', new: 'NEW PRACTICE', scenario: 'SIMULATED MESSAGE', from: 'From', notReal: 'Training simulation · No real links or payments', decision: 'What would you do?', choice: 'Choose the safest action', continue: 'Continue', finish: 'See my result', progress: 'Decision', of: 'of', feedback: 'Why this matters', completed: 'Simulation complete', excellent: 'Strong safety instincts', good: 'You spotted some warning signs', improve: 'A good opportunity to practise', score: 'Safety score', safe: 'Safer choices', review: 'What to remember', replay: 'Practise again', another: 'Try another scenario', back: 'Back to dashboard', allDone: 'You finished this scenario. The best protection is to pause, verify independently and never share secrets such as OTPs or PINs.', noResults: 'No simulations match this filter.', high: 'High risk', medium: 'Be careful', search: 'Search scenarios', searchPlaceholder: 'Try “bank”, “UPI” or “call”…',
  },
  ta: {
    eyebrow: 'பாதுகாப்பான பயிற்சி இடம்', title: 'மோசடி பயிற்சிக் கூடம்', intro: 'உண்மையான சூழல்களைப் பார்த்து முடிவெடுத்து, பாதுகாப்பாக இருக்க உதவும் அறிகுறிகளைக் கற்றுக்கொள்ளுங்கள். இவை பயிற்சிக்கான மாதிரிகள் மட்டுமே; உண்மையான செய்திகள் அல்லது பணப் பரிவர்த்தனைகள் இல்லை.',
    choose: 'ஒரு பயிற்சியைத் தேர்ந்தெடுக்கவும்', chooseHint: 'ஒவ்வொரு பயிற்சிக்கும் சுமார் 2–3 நிமிடங்கள்.', all: 'அனைத்தும்', bank: 'வங்கி', upi: 'UPI', calls: 'அழைப்புகள்', messages: 'செய்திகள்', attempts: 'முயற்சிகள்', best: 'சிறந்தது', new: 'புதிய பயிற்சி', scenario: 'மாதிரி செய்தி', from: 'அனுப்புநர்', notReal: 'பயிற்சி மாதிரி · உண்மையான இணைப்புகள் அல்லது பணம் இல்லை', decision: 'நீங்கள் என்ன செய்வீர்கள்?', choice: 'பாதுகாப்பான செயலைத் தேர்ந்தெடுக்கவும்', continue: 'தொடரவும்', finish: 'முடிவைப் பார்க்கவும்', progress: 'முடிவு', of: '/', feedback: 'இது ஏன் முக்கியம்', completed: 'பயிற்சி முடிந்தது', excellent: 'சிறந்த பாதுகாப்பு முடிவுகள்', good: 'சில எச்சரிக்கை அறிகுறிகளை அடையாளம் கண்டீர்கள்', improve: 'மேலும் பயிற்சி பெற இது நல்ல வாய்ப்பு', score: 'பாதுகாப்பு மதிப்பெண்', safe: 'பாதுகாப்பான தேர்வுகள்', review: 'நினைவில் கொள்ள வேண்டியது', replay: 'மீண்டும் பயிற்சி', another: 'வேறு பயிற்சி முயற்சிக்கவும்', back: 'முகப்புக்குத் திரும்பவும்', allDone: 'இந்தப் பயிற்சியை முடித்துவிட்டீர்கள். பாதுகாப்பின் சிறந்த வழி: நிதானிக்கவும், தனியாகச் சரிபார்க்கவும், OTP அல்லது PIN போன்ற ரகசியங்களைப் பகிர வேண்டாம்.', noResults: 'இந்த வடிகட்டியில் பயிற்சிகள் இல்லை.', high: 'அதிக ஆபத்து', medium: 'கவனமாக இருங்கள்', search: 'பயிற்சிகளைத் தேடுங்கள்', searchPlaceholder: '“வங்கி”, “UPI” அல்லது “அழைப்பு”…',
  },
}

const FILTERS = ['all', 'bank', 'upi', 'calls', 'messages']

export default function ScamLab() {
  const { i18n } = useTranslation()
  const { user } = useAuth()
  const language = i18n.resolvedLanguage?.startsWith('ta') ? 'ta' : 'en'
  const ui = COPY[language]
  const [stats, setStats] = useState(() => readPracticeData(user?.id).scenarios)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [scenarioId, setScenarioId] = useState(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [decisions, setDecisions] = useState(0)
  const [safeChoices, setSafeChoices] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const refresh = () => setStats(readPracticeData(user?.id).scenarios)
    window.addEventListener(practiceEventName(), refresh)
    return () => window.removeEventListener(practiceEventName(), refresh)
  }, [user?.id])

  const activeScenario = SCAM_SCENARIOS.find((scenario) => scenario.id === scenarioId)
  const currentStep = activeScenario?.steps[stepIndex]
  const filteredScenarios = useMemo(() => SCAM_SCENARIOS.filter((scenario) => {
    const matchesFilter = filter === 'all' || scenario.category === filter
    const searchable = `${scenario.title[language]} ${scenario.subtitle[language]} ${scenario.sender}`.toLowerCase()
    return matchesFilter && searchable.includes(query.trim().toLowerCase())
  }), [filter, language, query])

  const startScenario = (id) => {
    setScenarioId(id)
    setStepIndex(0)
    setPicked(null)
    setScore(0)
    setDecisions(0)
    setSafeChoices(0)
    setResult(null)
  }

  const selectChoice = (choice) => {
    if (picked) return
    setPicked(choice)
    setScore((value) => value + choice.score)
    setDecisions((value) => value + 1)
    if (choice.score >= 8) setSafeChoices((value) => value + 1)
  }

  const advance = () => {
    if (!picked || !activeScenario) return
    if (picked.next === null) {
      const nextDecisionCount = decisions
      const percent = Math.round((score / Math.max(1, nextDecisionCount * 10)) * 100)
      const summary = { percent, safeChoices, decisions: nextDecisionCount }
      recordScenarioResult(user?.id, activeScenario.id, summary)
      setStats(readPracticeData(user?.id).scenarios)
      setResult(summary)
      return
    }
    setStepIndex(picked.next)
    setPicked(null)
  }

  const leaveScenario = () => {
    setScenarioId(null)
    setResult(null)
    setPicked(null)
  }

  if (activeScenario && result) {
    const headline = result.percent >= 80 ? ui.excellent : result.percent >= 50 ? ui.good : ui.improve
    return (
      <div className="scam-lab-page">
        <div className="scam-lab-topline"><Link to="/" className="back">← {ui.back}</Link><span className="lab-kicker">{ui.completed}</span></div>
        <section className="lab-result-panel">
          <div className="lab-result-icon" aria-hidden="true">{result.percent >= 80 ? '🛡️' : '🧭'}</div>
          <p className="eyebrow">{ui.completed}</p>
          <h1>{headline}</h1>
          <p className="lab-result-intro">{ui.allDone}</p>
          <div className="lab-score-ring" style={{ '--score': `${result.percent * 3.6}deg` }}>
            <div><strong>{result.percent}%</strong><span>{ui.score}</span></div>
          </div>
          <div className="lab-result-stats">
            <div><strong>{result.safeChoices}/{result.decisions}</strong><span>{ui.safe}</span></div>
            <div><strong>{stats[activeScenario.id]?.attempts || 1}</strong><span>{ui.attempts}</span></div>
            <div><strong>{Math.max(stats[activeScenario.id]?.bestPercent || 0, result.percent)}%</strong><span>{ui.best}</span></div>
          </div>
          <div className="lab-result-tip"><span>✓</span><p><strong>{ui.review}</strong><br />{activeScenario.context[language]}</p></div>
          <div className="lab-result-actions">
            <button className="btn btn-outline" onClick={() => startScenario(activeScenario.id)}>{ui.replay}</button>
            <button className="btn" onClick={leaveScenario}>{ui.another} →</button>
          </div>
        </section>
      </div>
    )
  }

  if (activeScenario && currentStep) {
    return (
      <div className="scam-lab-page">
        <div className="scam-lab-topline">
          <button className="back back-button" onClick={leaveScenario}>← {ui.choose}</button>
          <span className="lab-kicker">{ui.progress} {decisions + 1} {ui.of} {activeScenario.steps.length}</span>
        </div>
        <div className="simulation-layout">
          <section className="simulation-main">
            <div className="simulation-heading">
              <span className="simulation-icon" aria-hidden="true">{activeScenario.icon}</span>
              <div><p className="eyebrow">{ui.scenario}</p><h1>{activeScenario.title[language]}</h1><p>{activeScenario.subtitle[language]}</p></div>
            </div>
            <div className="simulation-progress"><span style={{ width: `${Math.min(100, ((decisions + 1) / activeScenario.steps.length) * 100)}%` }} /></div>
            <div className="phone-mockup" aria-label={ui.scenario}>
              <div className="phone-top"><span>9:41</span><span>●●●  ▰</span></div>
              <div className="phone-contact"><span className="phone-avatar">{activeScenario.icon}</span><div><strong>{activeScenario.sender}</strong><small>{language === 'ta' ? 'இப்போது' : 'now'}</small></div><span className="phone-menu">•••</span></div>
              <div className="phone-chat">
                <div className="phone-date">{language === 'ta' ? 'இன்று' : 'TODAY'}</div>
                <div className="phone-message">{activeScenario.message[language]}<small>9:41 ✓✓</small></div>
                <div className="phone-warning">{activeScenario.context[language]}</div>
              </div>
              <div className="phone-disclaimer">{ui.notReal}</div>
            </div>
            <div className="simulation-decision card">
              <p className="eyebrow">{ui.choice}</p>
              <h2>{currentStep.prompt[language]}</h2>
              <div className="simulation-choices">
                {currentStep.choices.map((choice, index) => (
                  <button
                    type="button"
                    key={`${stepIndex}-${index}`}
                    className={`simulation-choice ${picked === choice ? (choice.score >= 8 ? 'choice-selected-safe' : 'choice-selected-risk') : ''}`}
                    onClick={() => selectChoice(choice)}
                    disabled={Boolean(picked)}
                  >
                    <span className="choice-number">{String.fromCharCode(65 + index)}</span>
                    <span>{choice.label[language]}</span>
                    <span className="choice-arrow">→</span>
                  </button>
                ))}
              </div>
              {picked && (
                <div className={`simulation-feedback ${picked.score >= 8 ? 'feedback-safe' : 'feedback-risk'}`} role="status">
                  <strong>{ui.feedback}</strong><p>{picked.feedback[language]}</p>
                </div>
              )}
              {picked && <button className="btn simulation-next" onClick={advance}>{picked.next === null ? ui.finish : ui.continue} →</button>}
            </div>
          </section>
          <aside className="simulation-aside">
            <div className="card simulation-guide"><p className="eyebrow">{language === 'ta' ? 'பயிற்சி குறிப்பு' : 'PRACTICE NOTE'}</p><h3>{language === 'ta' ? 'நிதானியுங்கள். சரிபாருங்கள்.' : 'Pause. Verify. Protect.'}</h3><p>{language === 'ta' ? 'அவசரம், பயம், ரகசியக் குறியீடுகள் மற்றும் அறிமுகமில்லாத இணைப்புகள் — இவை எச்சரிக்கை அறிகுறிகள்.' : 'Urgency, fear, requests for secret codes and unfamiliar links are warning signs.'}</p></div>
            <div className="card simulation-score-card"><span>{language === 'ta' ? 'இந்தச் சுற்றின் மதிப்பெண்' : 'ROUND SCORE'}</span><strong>{score} <small>/ {decisions * 10}</small></strong><div className="simulation-score-track"><span style={{ width: `${decisions ? (score / (decisions * 10)) * 100 : 0}%` }} /></div></div>
          </aside>
        </div>
      </div>
    )
  }

  const totalAttempts = Object.values(stats).reduce((sum, item) => sum + (item.attempts || 0), 0)
  const completedScenarios = SCAM_SCENARIOS.filter((scenario) => stats[scenario.id]?.attempts).length
  return (
    <div className="scam-lab-page">
      <section className="lab-hero">
        <div className="lab-hero-copy"><p className="eyebrow">{ui.eyebrow}</p><h1>{ui.title}</h1><p>{ui.intro}</p><div className="lab-hero-actions"><a href="#scenario-library" className="btn">{ui.choose} ↓</a><span className="lab-safe-label"><span /> {language === 'ta' ? 'பாதுகாப்பான பயிற்சி' : 'Safe practice mode'}</span></div></div>
        <div className="lab-hero-art" aria-hidden="true"><div className="lab-orbit orbit-one"/><div className="lab-orbit orbit-two"/><div className="lab-shield">✓</div><span className="lab-float lab-float-one">SMS</span><span className="lab-float lab-float-two">UPI</span><span className="lab-float lab-float-three">OTP</span></div>
      </section>

      <section className="lab-metrics">
        <div><span className="lab-metric-icon">▣</span><strong>{completedScenarios}/{SCAM_SCENARIOS.length}</strong><small>{language === 'ta' ? 'பயிற்சி செய்தவை' : 'Scenarios explored'}</small></div>
        <div><span className="lab-metric-icon">↻</span><strong>{totalAttempts}</strong><small>{language === 'ta' ? 'மொத்த முயற்சிகள்' : 'Total attempts'}</small></div>
        <div><span className="lab-metric-icon">★</span><strong>{Object.values(stats).reduce((sum, item) => sum + (item.safeChoices || 0), 0)}</strong><small>{language === 'ta' ? 'பாதுகாப்பான முடிவுகள்' : 'Safer decisions made'}</small></div>
      </section>

      <section id="scenario-library" className="scenario-library">
        <div className="section-heading"><div><p className="eyebrow">{ui.eyebrow}</p><h2>{ui.choose}</h2><p className="scenario-subheading">{ui.chooseHint}</p></div><span className="section-count">{completedScenarios} / {SCAM_SCENARIOS.length}</span></div>
        <div className="scenario-toolbar">
          <div className="scenario-filters" role="group" aria-label={ui.choose}>{FILTERS.map((item) => <button key={item} className={filter === item ? 'scenario-filter active' : 'scenario-filter'} onClick={() => setFilter(item)}>{ui[item]}</button>)}</div>
          <label className="scenario-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ui.searchPlaceholder} aria-label={ui.search} /></label>
        </div>
        {filteredScenarios.length ? <div className="scenario-grid">{filteredScenarios.map((scenario) => {
          const progress = stats[scenario.id]
          return <article className="scenario-card" key={scenario.id}>
            <div className="scenario-card-top"><span className="scenario-card-icon">{scenario.icon}</span><span className={`risk-pill risk-${scenario.risk}`}>{scenario.risk === 'high' ? ui.high : ui.medium}</span></div>
            <p className="scenario-category">{ui[scenario.category] || scenario.category}</p>
            <h3>{scenario.title[language]}</h3><p className="scenario-card-copy">{scenario.subtitle[language]}</p>
            <div className="scenario-card-meta"><span>{progress?.attempts ? `${progress.attempts} ${ui.attempts}` : ui.new}</span>{progress?.bestPercent != null && <strong>{ui.best}: {progress.bestPercent}%</strong>}</div>
            <button className="scenario-start" onClick={() => startScenario(scenario.id)}>{progress?.attempts ? (language === 'ta' ? 'மீண்டும் பயிற்சி' : 'Practise again') : (language === 'ta' ? 'தொடங்கவும்' : 'Start simulation')} <span>→</span></button>
          </article>
        })}</div> : <p className="scenario-empty">{ui.noResults}</p>}
      </section>
      <p className="lab-privacy-note">{language === 'ta' ? 'உங்கள் பயிற்சி முடிவுகள் இந்த உலாவியில் உள்ள சாதனத்தில் சேமிக்கப்படும்.' : 'Practice results are saved locally in this browser on this device.'}</p>
    </div>
  )
}
