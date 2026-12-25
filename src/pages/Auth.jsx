import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from 'react-i18next'
import Header from '../components/Header'

function friendly(msg) {
  const m = (msg || '').toLowerCase()
  if (m.includes('invalid login')) return 'That email or password is not right. Please check and try again.'
  if (m.includes('already registered')) return 'This email already has an account. Choose "Sign in" instead.'
  if (m.includes('email not confirmed')) return 'Please open the confirmation email we sent you, then sign in.'
  if (m.includes('rate limit')) return 'Too many tries. Please wait a few minutes and try again.'
  return 'Something went wrong. Please check your internet and try again.'
}

export default function Auth() {
  const { t, i18n } = useTranslation()
  const { user, signIn, signUp } = useAuth()
  const [mode, setMode] = useState('in')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ type: '', text: '' })
  const tamil = i18n.language?.startsWith('ta')

  if (user) return <Navigate to="/" replace />

  const submit = async (e) => {
    e.preventDefault()
    setMsg({ type: '', text: '' })
    if (mode === 'up' && password.length < 8) {
      setMsg({ type: 'err', text: 'Please choose a password with at least 8 characters.' })
      return
    }
    setBusy(true)
    const { data, error } = mode === 'in'
      ? await signIn(email.trim(), password)
      : await signUp(email.trim(), password, name.trim() || 'Friend')
    setBusy(false)
    if (error) setMsg({ type: 'err', text: friendly(error.message) })
    else if (mode === 'up' && !data.session) {
      setMsg({ type: 'ok', text: 'Account created. Please open the email we sent you to confirm, then sign in.' })
    }
  }

  return (
    <div className="auth-screen">
      <Header minimal />
      <main className="auth-layout">
        <section className="auth-story">
          <div className="auth-story-badge"><span className="auth-story-pulse" /> {tamil ? 'அனைவருக்கும் இணையப் பாதுகாப்பு' : 'DIGITAL SAFETY FOR EVERYONE'}</div>
          <h1>{tamil ? 'நம்பிக்கையுடன் இணையத்தைப் பயன்படுத்துங்கள்.' : 'Feel safer in your digital world.'}</h1>
          <p>{tamil ? 'எளிய பாடங்கள், நடைமுறைப் பயிற்சிகள் மற்றும் தெளிவான வழிகாட்டுதலுடன் இணையப் பாதுகாப்பைக் கற்றுக்கொள்ளுங்கள்.' : 'Build the confidence to spot scams, protect your information and use digital services safely — one simple lesson at a time.'}</p>
          <div className="auth-benefits">
            <div><span className="benefit-icon">✓</span><span>{tamil ? 'எளிய, படிப்படியான பாடங்கள்' : 'Simple, step-by-step lessons'}</span></div>
            <div><span className="benefit-icon">◇</span><span>{tamil ? 'நிஜ வாழ்க்கைச் சூழல் பயிற்சிகள்' : 'Real-life safety scenarios'}</span></div>
            <div><span className="benefit-icon">⌁</span><span>{tamil ? 'உங்கள் சொந்த வேகத்தில் கற்றல்' : 'Learn at your own pace'}</span></div>
          </div>
          <div className="auth-quote">
            <span className="quote-mark">“</span>
            <p>{tamil ? 'சந்தேகம் வந்தால், நிறுத்துங்கள். சரிபாருங்கள். பிறகே செயல்படுங்கள்.' : 'Pause when something feels unusual. Verify before you trust. Stay in control.'}</p>
          </div>
          <div className="auth-decoration auth-decoration-one" aria-hidden="true" />
          <div className="auth-decoration auth-decoration-two" aria-hidden="true" />
        </section>

        <section className="auth-card">
          <div className="auth-heading">
            <p className="eyebrow">{mode === 'in' ? (tamil ? 'மீண்டும் வரவேற்கிறோம்' : 'WELCOME BACK') : (tamil ? 'உங்கள் பயணத்தைத் தொடங்குங்கள்' : 'START YOUR JOURNEY')}</p>
            <h2>{mode === 'in' ? t('welcome') : t('createAccount')}</h2>
            <p className="auth-description">
              {mode === 'in'
                ? 'Sign in to continue your digital safety learning journey.'
                : 'Create your account and start learning how to stay safe online.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {mode === 'up' && (
              <label>
                {tamil ? 'உங்களை எப்படிக் குறிப்பிட வேண்டும்?' : 'Your name'}
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder={tamil ? 'உங்கள் பெயர்' : 'Your first name'} />
              </label>
            )}
            <label>
              {t('email')}
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="name@example.com" />
            </label>
            <label>
              {t('password')}
              <input type={show ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} />
            </label>
            <label className="check password-check">
              <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
              {t('showPassword')}
            </label>
            {msg.text && <p className={`note ${msg.type}`} role={msg.type === 'err' ? 'alert' : 'status'}>{msg.text}</p>}
            <button className="btn auth-submit" disabled={busy}>
              {busy ? 'Please wait…' : mode === 'in' ? t('signIn') : t('createAccount')}
              {!busy && <span aria-hidden="true">→</span>}
            </button>
            <div className="auth-switch-wrap">
              <span>{mode === 'in' ? (tamil ? 'புதியவரா?' : 'New to Digital Suraksha?') : (tamil ? 'ஏற்கனவே கணக்கு உள்ளதா?' : 'Already have an account?')}</span>
              <button type="button" className="btn-link auth-switch" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setMsg({ type: '', text: '' }) }}>
                {mode === 'in' ? t('createAccount') : t('signIn')}
              </button>
            </div>
          </form>
          <p className="auth-security-note"><span aria-hidden="true">▣</span> {tamil ? 'உங்கள் கணக்கு பாதுகாப்பாக நிர்வகிக்கப்படுகிறது.' : 'Your account is protected with secure authentication.'}</p>
        </section>
      </main>
    </div>
  )
}
