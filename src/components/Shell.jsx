import { useAuth } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { useTranslation } from 'react-i18next'
import Header from './Header'

export default function Shell({ children }) {
  const { signOut } = useAuth()
  const { profile, newBadge, setNewBadge, error, setError } = useProgress()
  const { t, i18n } = useTranslation()
  const tamil = i18n.resolvedLanguage?.startsWith('ta')

  return (
    <>
      <a className="skip" href="#main">{t('shell.skip')}</a>
      <Header>
        <div className="learning-stats" aria-label={tamil ? 'கற்றல் முன்னேற்றம்' : 'Learning progress'}>
          <span className="learning-stat-streak">🔥 <strong>{profile.streak || 0}</strong><small>{tamil ? 'நாள்' : 'streak'}</small></span>
          <span className="learning-stat-xp">⭐ <strong>{profile.xp || 0}</strong><small>XP</small></span>
        </div>
        <button type="button" className="signout-btn" onClick={signOut}>
          <span aria-hidden="true">↗</span> {t('shell.signOut')}
        </button>
      </Header>

      {newBadge && (
        <div className="toast toast-success" role="status">
          <span className="toast-icon" aria-hidden="true">{newBadge.icon}</span>
          <div><strong>{t('shell.newBadge')}: {t(`badges.${newBadge.id}.name`)}</strong><p>{t(`badges.${newBadge.id}.desc`)}</p></div>
          <button type="button" className="toast-close" onClick={() => setNewBadge(null)} aria-label={t('shell.close')}>×</button>
        </div>
      )}

      {error && (
        <div className="toast toast-err" role="alert">
          <div>{error}</div>
          <button type="button" className="toast-close" onClick={() => setError('')} aria-label={t('shell.close')}>×</button>
        </div>
      )}

      <main id="main" className="page">{children}</main>
      <footer className="global-footer">
        <strong>Digital Suraksha</strong>
        <span>{tamil ? 'நிதானியுங்கள் · சரிபாருங்கள் · பாதுகாப்பாக இருங்கள்' : 'Pause · Verify · Protect — digital confidence for everyone.'}</span>
        <a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">{tamil ? 'அதிகாரப்பூர்வ இணையக் குற்றப் புகார் தளம்' : 'Official cybercrime portal'} ↗</a>
      </footer>
    </>
  )
}
