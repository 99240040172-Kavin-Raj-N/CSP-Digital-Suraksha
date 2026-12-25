import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const SIZES = [18, 20, 22]

export default function Header({ children, minimal = false }) {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const currentLanguage = i18n.resolvedLanguage || i18n.language
  const tamil = currentLanguage.startsWith('ta')
  const [size, setSize] = useState(() => {
    try {
      const savedSize = Number(localStorage.getItem('ds-size'))
      return SIZES.includes(savedSize) ? savedSize : 18
    } catch {
      return 18
    }
  })

  useEffect(() => {
    document.documentElement.style.fontSize = `${tamil ? Math.round(size * 0.92) : size}px`
    document.documentElement.lang = tamil ? 'ta' : 'en'
    try { localStorage.setItem('ds-size', String(size)) } catch { /* Storage is optional. */ }
  }, [size, tamil])

  const step = (direction) => {
    const currentIndex = SIZES.indexOf(size)
    const nextIndex = Math.max(0, Math.min(SIZES.length - 1, currentIndex + direction))
    setSize(SIZES[nextIndex])
  }

  const changeLanguage = (language) => {
    i18n.changeLanguage(language)
    try { localStorage.setItem('language', language) } catch { /* Storage is optional. */ }
  }

  const navItems = [
    { to: '/', label: tamil ? 'முகப்பு' : 'Overview', key: 'home', exact: true },
    { to: '/#missions', label: tamil ? 'கற்றல்' : 'Learn', key: 'learn' },
    { to: '/scam-lab', label: tamil ? 'பயிற்சி' : 'Scam Lab', key: 'practice' },
    { to: '/message-check', label: tamil ? 'செய்தியைச் சரிபார்க்க' : 'Message Check', key: 'check' },
    { to: '/help', label: tamil ? 'உதவி' : 'Get help', key: 'help' },
  ]

  const active = (item) => {
    if (item.key === 'home') return location.pathname === '/'
    if (item.key === 'learn') return location.pathname.startsWith('/mission/') || (location.pathname === '/' && location.hash === '#missions')
    if (item.key === 'practice') return location.pathname.startsWith('/scam-lab')
    if (item.key === 'check') return location.pathname.startsWith('/message-check')
    return location.pathname.startsWith('/help')
  }

  return (
    <header className="site-header">
      <div className="bar">
        <Link to="/" className="brand" aria-label={t('shell.home')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" role="presentation">
              <path d="M16 3.5 26 7v8.1c0 6.3-4.1 10.8-10 13.4C10.1 25.9 6 21.4 6 15.1V7l10-3.5Z" />
              <path d="m11.5 15.8 3 3 6.3-6.6" />
            </svg>
          </span>
          <span className="brand-wordmark">Digital <strong>Suraksha</strong><small>{tamil ? 'கற்றுக்கொள்ளுங்கள் · பயிற்சி செய்யுங்கள் · பாதுகாப்பாக இருங்கள்' : 'LEARN · PRACTISE · STAY SAFE'}</small></span>
        </Link>

        {!minimal && (
          <nav className="site-nav" aria-label={tamil ? 'முதன்மை வழிசெலுத்தல்' : 'Main navigation'}>
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                className={`site-nav-link${active(item) ? ' active' : ''}`}
                aria-current={active(item) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="bar-tools">
          <div className="language-toggle" role="group" aria-label={t('shell.language')}>
            <button type="button" className="language-option" onClick={() => changeLanguage('en')} aria-pressed={currentLanguage.startsWith('en')}>EN</button>
            <button type="button" className="language-option" onClick={() => changeLanguage('ta')} aria-pressed={tamil}>தமிழ்</button>
          </div>
          <span className="toolbar-divider" aria-hidden="true" />
          <div className="sizer" role="group" aria-label={t('shell.textSize')}>
            <button type="button" className="text-size-btn" onClick={() => step(-1)} aria-label={t('shell.smaller')} disabled={size === SIZES[0]}>A−</button>
            <button type="button" className="text-size-btn" onClick={() => step(1)} aria-label={t('shell.bigger')} disabled={size === SIZES[2]}>A+</button>
          </div>
          {children}
        </div>
      </div>
    </header>
  )
}
