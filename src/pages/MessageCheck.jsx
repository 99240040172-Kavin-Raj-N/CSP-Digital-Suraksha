import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const COPY = {
  en: {
    eyebrow: 'PAUSE BEFORE YOU TAP', title: 'Check the warning signs.', intro: 'A quick, private checklist to help you think through a suspicious message, call or website. You do not need to paste the message here.',
    privacy: 'Your answers stay in this browser. Nothing is sent to a server.', step: 'STEP', of: 'OF', next: 'Continue', back: 'Back', see: 'See my guidance', restart: 'Start again',
    prompts: [
      { title: 'How did this reach you?', helper: 'Choose the channel that best describes it.', options: ['A text message or SMS', 'A phone call', 'WhatsApp or social media', 'A website, pop-up or QR code', 'Email'] },
      { title: 'What are you being asked to do?', helper: 'Select every action the sender wants you to take.', options: ['Share an OTP, PIN, password or card details', 'Send money, approve a payment or scan a QR code', 'Open a link or download / install an app', 'Share personal or identity information', 'Act immediately to avoid a problem or claim a reward', 'Nothing — it is only giving information'] },
      { title: 'Do you notice any of these warning signs?', helper: 'Select all that apply. It is okay if you are unsure.', options: ['The sender is unknown or the contact details look unusual', 'It creates fear, urgency or pressure', 'It promises a prize, refund, job or unexpected benefit', 'It asks me to keep the conversation secret', 'The link or website address looks unfamiliar', 'The wording, branding or request feels unusual'] },
    ],
    resultTitle: 'Your safety check', highTitle: 'Several serious warning signs', highBody: 'Do not reply, click, install anything, share information or send money. Stop the interaction and verify through an official channel you find independently.',
    cautionTitle: 'Pause and verify first', cautionBody: 'Some warning signs are present. Do not use the contact details or link in the message. Open the organisation’s official app or find its contact details independently.',
    unknownTitle: 'No obvious warning signs selected', unknownBody: 'That does not prove the message is genuine. Unexpected messages can still be harmful. Verify independently before sharing information, paying or opening links.',
    redFlags: 'Warning signs selected', channel: 'Contact method', request: 'Requested actions', nextSteps: 'What to do next', help: 'Open the step-by-step help centre', practise: 'Practise spotting a scam', disclaimer: 'This checklist is educational. It cannot verify a sender, inspect a link or determine with certainty whether a message is genuine.',
    safeRule: 'A simple rule to remember', safeRuleText: 'Never share an OTP, UPI PIN, card PIN or password. You do not need to reveal these to receive money or get help from a genuine bank.',
  },
  ta: {
    eyebrow: 'தொடுவதற்கு முன் நிதானியுங்கள்', title: 'எச்சரிக்கை அறிகுறிகளைச் சரிபார்க்கவும்.', intro: 'சந்தேகமான செய்தி, அழைப்பு அல்லது இணையதளத்தைப் பற்றி சிந்திக்க உதவும் தனிப்பட்ட சரிபார்ப்புப் பட்டியல். செய்தியை இங்கே ஒட்ட வேண்டிய அவசியமில்லை.',
    privacy: 'உங்கள் பதில்கள் இந்த உலாவியிலேயே இருக்கும். எந்தத் தகவலும் சேவையகத்திற்கு அனுப்பப்படாது.', step: 'படி', of: '/', next: 'தொடரவும்', back: 'பின்செல்', see: 'வழிகாட்டியைப் பார்க்கவும்', restart: 'மீண்டும் தொடங்கவும்',
    prompts: [
      { title: 'இது உங்களை எப்படித் தொடர்புகொண்டது?', helper: 'பொருத்தமான வழியைத் தேர்ந்தெடுக்கவும்.', options: ['குறுஞ்செய்தி அல்லது SMS', 'தொலைபேசி அழைப்பு', 'WhatsApp அல்லது சமூக ஊடகம்', 'இணையதளம், பாப்-அப் அல்லது QR குறியீடு', 'மின்னஞ்சல்'] },
      { title: 'நீங்கள் என்ன செய்ய வேண்டும் என்று கேட்கப்படுகிறது?', helper: 'அனுப்புநர் கேட்கும் அனைத்துச் செயல்களையும் தேர்ந்தெடுக்கவும்.', options: ['OTP, PIN, கடவுச்சொல் அல்லது அட்டை விவரங்களைப் பகிரவும்', 'பணம் அனுப்பவும், பணம் செலுத்த ஒப்புதல் அளிக்கவும் அல்லது QR குறியீட்டை ஸ்கேன் செய்யவும்', 'இணைப்பைத் திறக்கவும் அல்லது செயலியைப் பதிவிறக்கவும் / நிறுவவும்', 'தனிப்பட்ட அல்லது அடையாள விவரங்களைப் பகிரவும்', 'பிரச்சினையைத் தவிர்க்க அல்லது பரிசைப் பெற உடனே செயல்படவும்', 'எதுவுமில்லை — தகவல் மட்டுமே வழங்குகிறது'] },
      { title: 'இந்த எச்சரிக்கை அறிகுறிகளில் ஏதேனும் உள்ளதா?', helper: 'பொருந்துவன அனைத்தையும் தேர்ந்தெடுக்கவும். உறுதியாகத் தெரியாவிட்டாலும் பரவாயில்லை.', options: ['அனுப்புநர் தெரியாதவர் அல்லது தொடர்பு விவரங்கள் வித்தியாசமாக உள்ளன', 'பயம், அவசரம் அல்லது அழுத்தம் உருவாக்கப்படுகிறது', 'பரிசு, பணத்திருப்பி, வேலை அல்லது எதிர்பாராத நன்மை வழங்குவதாகக் கூறுகிறது', 'இந்த உரையாடலை ரகசியமாக வைத்திருக்கச் சொல்கிறது', 'இணைப்பு அல்லது இணையதள முகவரி அறிமுகமில்லாததாக உள்ளது', 'சொற்கள், அடையாளம் அல்லது கோரிக்கை வழக்கத்திற்கு மாறாக உள்ளது'] },
    ],
    resultTitle: 'உங்கள் பாதுகாப்புச் சரிபார்ப்பு', highTitle: 'பல முக்கிய எச்சரிக்கை அறிகுறிகள் உள்ளன', highBody: 'பதிலளிக்க வேண்டாம், இணைப்பைத் திறக்க வேண்டாம், செயலியை நிறுவ வேண்டாம், விவரங்களைப் பகிர வேண்டாம், பணம் அனுப்ப வேண்டாம். தொடர்பை நிறுத்தி, நீங்களே கண்டறியும் அதிகாரப்பூர்வ வழியில் சரிபார்க்கவும்.',
    cautionTitle: 'முதலில் நிதானித்து சரிபார்க்கவும்', cautionBody: 'சில எச்சரிக்கை அறிகுறிகள் உள்ளன. செய்தியில் உள்ள தொடர்பு விவரங்களையோ இணைப்பையோ பயன்படுத்த வேண்டாம். நிறுவனத்தின் அதிகாரப்பூர்வ செயலியைத் திறக்கவும் அல்லது அதன் தொடர்பு விவரங்களைத் தனியாகக் கண்டறியவும்.',
    unknownTitle: 'வெளிப்படையான எச்சரிக்கை அறிகுறிகள் தேர்ந்தெடுக்கப்படவில்லை', unknownBody: 'அதனால் செய்தி உண்மையானது என்று நிரூபிக்கப்படாது. எதிர்பாராத செய்திகளும் ஆபத்தானவையாக இருக்கலாம். விவரங்களைப் பகிர்வதற்கு, பணம் செலுத்துவதற்கு அல்லது இணைப்பைத் திறப்பதற்கு முன் தனியாகச் சரிபார்க்கவும்.',
    redFlags: 'தேர்ந்தெடுத்த எச்சரிக்கை அறிகுறிகள்', channel: 'தொடர்பு வழி', request: 'கேட்கப்பட்ட செயல்கள்', nextSteps: 'அடுத்து என்ன செய்ய வேண்டும்', help: 'படிப்படியான உதவி மையத்தைத் திறக்கவும்', practise: 'மோசடியை அடையாளம் காணப் பயிற்சி செய்யவும்', disclaimer: 'இந்தப் பட்டியல் விழிப்புணர்வுக்கானது. அனுப்புநரையோ இணைப்பையோ சரிபார்க்கவோ, செய்தி உண்மையானதா என்பதை உறுதியாகக் கூறவோ முடியாது.',
    safeRule: 'நினைவில் கொள்ள வேண்டிய எளிய விதி', safeRuleText: 'OTP, UPI PIN, அட்டை PIN அல்லது கடவுச்சொல்லை யாரிடமும் பகிர வேண்டாம். பணம் பெறுவதற்கோ உண்மையான வங்கியிடமிருந்து உதவி பெறுவதற்கோ இவற்றை வெளிப்படுத்தத் தேவையில்லை.',
  },
}

export default function MessageCheck() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage?.startsWith('ta') ? 'ta' : 'en'
  const c = COPY[language]
  const [step, setStep] = useState(0)
  const [channel, setChannel] = useState(null)
  const [actions, setActions] = useState([])
  const [flags, setFlags] = useState([])
  const [complete, setComplete] = useState(false)

  const selectedLabels = useMemo(() => ({
    channel: channel === null ? '' : c.prompts[0].options[channel],
    actions: actions.map((index) => c.prompts[1].options[index]),
    flags: flags.map((index) => c.prompts[2].options[index]),
  }), [actions, c.prompts, channel, flags])

  const highConcern = actions.includes(0) || (actions.includes(1) && flags.length > 0) || (actions.includes(3) && flags.some((item) => [0, 1, 3, 5].includes(item))) || flags.length >= 4
  const hasWarnings = actions.some((item) => [0, 1, 2, 3, 4].includes(item)) || flags.length > 0

  const toggle = (list, setter, value) => setter((previous) => previous.includes(value) ? previous.filter((item) => item !== value) : [...previous, value])
  const reset = () => { setStep(0); setChannel(null); setActions([]); setFlags([]); setComplete(false) }

  return (
    <div className="message-check-page">
      <div className="message-check-breadcrumb"><Link to="/">← {language === 'ta' ? 'முகப்பு' : 'Dashboard'}</Link><span>{c.eyebrow}</span></div>
      <section className="message-check-hero">
        <div className="message-check-hero-copy"><p className="eyebrow">{c.eyebrow}</p><h1>{c.title}</h1><p>{c.intro}</p><div className="message-check-privacy"><span>▣</span>{c.privacy}</div></div>
        <div className="message-check-hero-art" aria-hidden="true"><div className="message-check-orbit"/><div className="message-check-shield">✓</div><span className="check-art-dot dot-a">!</span><span className="check-art-dot dot-b">↗</span><span className="check-art-dot dot-c">?</span></div>
      </section>

      {!complete ? (
        <section className="message-check-workspace">
          <aside className="message-check-steps-card">
            <p className="eyebrow">{language === 'ta' ? 'சரிபார்ப்பு வழிகாட்டி' : 'YOUR CHECKLIST'}</p>
            {[0, 1, 2].map((item) => <div className={`check-step-indicator${step === item ? ' current' : ''}${(item === 0 && channel !== null) || (item === 1 && actions.length) || (item === 2 && flags.length) ? ' visited' : ''}`} key={item}><span>{item + 1}</span><div><strong>{language === 'ta' ? ['தொடர்பு வழி', 'கோரிக்கை', 'எச்சரிக்கை அறிகுறிகள்'][item] : ['Contact method', 'What it asks', 'Warning signs'][item]}</strong><small>{language === 'ta' ? ['எப்படி வந்தது?', 'என்ன செய்யச் சொல்கிறது?', 'எது வித்தியாசமாக உள்ளது?'][item] : ['How did it reach you?', 'What does it ask?', 'What feels unusual?'][item]}</small></div>{((item === 0 && channel !== null) || (item === 1 && actions.length) || (item === 2 && flags.length)) && <b>✓</b>}</div>)}
            <div className="check-step-note"><span>i</span><p>{language === 'ta' ? 'சந்தேகமாக இருந்தால் எந்தச் செயலையும் செய்யாமல் நிறுத்துவது பாதுகாப்பானது.' : 'When in doubt, pause. You do not have to act immediately.'}</p></div>
          </aside>
          <div className="message-check-form-card">
            <div className="message-check-form-top"><span>{c.step} {step + 1} {c.of} 3</span><span>{Math.round(((step + 1) / 3) * 100)}%</span></div>
            <div className="message-check-progress"><span style={{ width: `${((step + 1) / 3) * 100}%` }}/></div>
            <p className="eyebrow">{language === 'ta' ? ['தொடர்பு விவரம்', 'கோரப்பட்ட செயல்', 'உங்கள் கவனிப்பு'][step] : ['THE CONTACT', 'THE REQUEST', 'YOUR OBSERVATIONS'][step]}</p>
            <h2>{c.prompts[step].title}</h2><p className="message-check-helper">{c.prompts[step].helper}</p>
            <div className={`message-check-options${step === 0 ? ' single-select' : ''}`}>
              {c.prompts[step].options.map((option, index) => {
                const selected = step === 0 ? channel === index : step === 1 ? actions.includes(index) : flags.includes(index)
                const onClick = () => {
                  if (step === 0) { setChannel(index); return }
                  if (step === 1 && index === 5) { setActions((previous) => previous.includes(5) ? [] : [5]); return }
                  if (step === 1) setActions((previous) => previous.includes(index) ? previous.filter((item) => item !== index && item !== 5) : [...previous.filter((item) => item !== 5), index])
                  else toggle(flags, setFlags, index)
                }
                return <button type="button" key={option} className={`message-check-option${selected ? ' selected' : ''}`} onClick={onClick} aria-pressed={selected}><span className="message-check-option-mark">{selected ? '✓' : step === 0 ? '○' : '+'}</span><span>{option}</span></button>
              })}
            </div>
            <div className="message-check-actions"><button type="button" className="btn-outline" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>{c.back}</button><button type="button" className="btn" onClick={() => step < 2 ? setStep((value) => value + 1) : setComplete(true)} disabled={step === 0 && channel === null}>{step < 2 ? c.next : c.see} <span>→</span></button></div>
          </div>
        </section>
      ) : (
        <section className="message-check-result" aria-live="polite">
          <div className={`message-result-icon${highConcern ? ' danger' : hasWarnings ? ' caution' : ''}`}>{highConcern ? '!' : hasWarnings ? '⌁' : '✓'}</div>
          <p className="eyebrow">{c.resultTitle}</p>
          <h2>{highConcern ? c.highTitle : hasWarnings ? c.cautionTitle : c.unknownTitle}</h2>
          <p className="message-result-intro">{highConcern ? c.highBody : hasWarnings ? c.cautionBody : c.unknownBody}</p>
          <div className="message-result-summary"><div><span>{c.channel}</span><strong>{selectedLabels.channel}</strong></div><div><span>{c.request}</span><strong>{selectedLabels.actions.length ? selectedLabels.actions.join(' · ') : '—'}</strong></div><div><span>{c.redFlags}</span><strong>{selectedLabels.flags.length ? selectedLabels.flags.join(' · ') : '—'}</strong></div></div>
          <div className="message-result-next"><p className="eyebrow">{c.nextSteps}</p><div className="message-result-rule"><span>✓</span><div><strong>{c.safeRule}</strong><p>{c.safeRuleText}</p></div></div><div className="message-result-links"><Link className="btn" to="/help">{c.help} <span>→</span></Link><Link className="btn-outline" to="/scam-lab">{c.practise} <span>→</span></Link></div></div>
          <button type="button" className="message-check-restart" onClick={reset}>↻ {c.restart}</button>
          <p className="message-check-disclaimer">{c.disclaimer}</p>
        </section>
      )}
    </div>
  )
}
