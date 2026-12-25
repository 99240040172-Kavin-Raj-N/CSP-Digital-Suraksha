import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const HELP = {
  en: {
    eyebrow: 'WHEN SOMETHING DOES NOT FEEL RIGHT', title: 'Get help, one step at a time.', intro: 'Choose what happened. We will show you practical next steps. Do not feel embarrassed — acting quickly and contacting the right organisation matters most.',
    choose: 'What happened?', note: 'Choose the closest match. If money has been lost, contact your bank and report it immediately.',
    situations: [
      { id: 'money', icon: '💸', title: 'I sent money or see an unknown transaction', urgent: true, steps: ['Contact your bank or payment app immediately using its official app or number. Ask them to report the transaction and secure your account.', 'Call 1930 as soon as possible to report suspected financial cyber fraud.', 'Submit a complaint at the National Cyber Crime Reporting Portal. Keep the transaction ID, time, amount and screenshots ready.', 'Do not delete messages or call logs. Save evidence, but do not forward suspicious links to others.'] },
      { id: 'otp', icon: '🔐', title: 'I shared an OTP, PIN or password', urgent: true, steps: ['Contact your bank / card provider immediately through its official channel. Ask them to secure or temporarily block affected access.', 'Change the affected password from a trusted device. Never reuse that password on other accounts.', 'Check recent transactions and account activity. Report anything you do not recognise.', 'If money was taken, call 1930 quickly and file a complaint at the cybercrime portal.'] },
      { id: 'link', icon: '🔗', title: 'I clicked a suspicious link', urgent: false, steps: ['Close the page. Do not enter information, download files or approve permissions.', 'If you entered a password, change it from a trusted device and enable additional account security where available.', 'If you installed an app or granted remote access, disconnect from the session, remove the app and contact your bank if banking information may be exposed.', 'Watch for unusual account activity. If money is lost or payment details were misused, contact your bank and call 1930.'] },
      { id: 'call', icon: '📞', title: 'I received a suspicious call or message', urgent: false, steps: ['Stop replying. Do not share OTPs, PINs, passwords, card details or identity documents.', 'Do not call back using the number in the message. Find the organisation’s official contact details yourself.', 'Block and report the sender in the phone or messaging app.', 'If you shared information or lost money, contact your bank and report the incident at 1930 / the cybercrime portal.'] },
      { id: 'device', icon: '📱', title: 'Someone may have access to my phone', urgent: true, steps: ['End any screen-sharing session and disconnect the unknown caller. Do not follow further instructions from them.', 'From a trusted device, change important passwords and contact your bank if payment apps or banking accounts may have been exposed.', 'Review recently installed apps and remove anything you do not recognise. Ask a trusted technician for help if you are unsure.', 'Report financial loss quickly through your bank, 1930 and the cybercrime portal.'] },
    ],
    urgent: 'Act quickly', checklist: 'Your next steps', official: 'Official reporting options', call: 'Call 1930 for financial cyber fraud', portal: 'Open cybercrime reporting portal', bank: 'Use the official number in your bank app or on your card', reset: 'Choose another situation', reminder: 'Important reminder', reminderText: 'Never share an OTP, UPI PIN, card PIN or password with anyone. A genuine support person will not ask you to reveal these secrets.',
  },
  ta: {
    eyebrow: 'ஏதாவது சரியாக இல்லை என்று தோன்றினால்', title: 'ஒவ்வொரு படியாக உதவி பெறுங்கள்.', intro: 'என்ன நடந்தது என்பதைத் தேர்ந்தெடுக்கவும். அடுத்து செய்ய வேண்டியவற்றைக் காட்டுகிறோம். தயங்க வேண்டாம் — விரைவாகச் செயல்பட்டு சரியான அமைப்பைத் தொடர்புகொள்வது முக்கியம்.',
    choose: 'என்ன நடந்தது?', note: 'பொருத்தமான ஒன்றைத் தேர்ந்தெடுக்கவும். பணம் இழந்திருந்தால் உடனே வங்கியைத் தொடர்புகொண்டு புகாரளிக்கவும்.',
    situations: [
      { id: 'money', icon: '💸', title: 'பணம் அனுப்பிவிட்டேன் அல்லது தெரியாத பரிவர்த்தனை உள்ளது', urgent: true, steps: ['வங்கியின் அதிகாரப்பூர்வ செயலி அல்லது எண்ணைப் பயன்படுத்தி உடனே வங்கி / பணப்பரிவர்த்தனை செயலியைத் தொடர்புகொள்ளுங்கள். பரிவர்த்தனையைப் புகாரளித்து கணக்கைப் பாதுகாக்கச் சொல்லுங்கள்.', 'நிதி இணைய மோசடி என சந்தேகித்தால் விரைவாக 1930-ஐ அழைக்கவும்.', 'தேசிய இணைய குற்றப் புகார் தளத்தில் புகாரளிக்கவும். பரிவர்த்தனை எண், நேரம், தொகை மற்றும் ஸ்கிரீன்ஷாட்களைத் தயாராக வைத்திருங்கள்.', 'செய்திகளையோ அழைப்பு பதிவுகளையோ நீக்க வேண்டாம். ஆதாரங்களைச் சேமிக்கவும்; சந்தேக இணைப்புகளை மற்றவர்களுக்கு அனுப்ப வேண்டாம்.'] },
      { id: 'otp', icon: '🔐', title: 'OTP, PIN அல்லது கடவுச்சொல்லைப் பகிர்ந்துவிட்டேன்', urgent: true, steps: ['அதிகாரப்பூர்வ வழியில் உடனே வங்கி / அட்டை வழங்குநரைத் தொடர்புகொள்ளுங்கள். பாதிக்கப்பட்ட அணுகலைப் பாதுகாக்க அல்லது தற்காலிகமாகத் தடுக்கச் சொல்லுங்கள்.', 'நம்பகமான சாதனத்தில் பாதிக்கப்பட்ட கடவுச்சொல்லை மாற்றுங்கள். அதே கடவுச்சொல்லை வேறு கணக்குகளில் பயன்படுத்த வேண்டாம்.', 'சமீபத்திய பரிவர்த்தனைகள் மற்றும் கணக்கு செயல்பாடுகளைச் சரிபார்க்கவும். தெரியாதவற்றைப் புகாரளிக்கவும்.', 'பணம் எடுக்கப்பட்டிருந்தால் விரைவாக 1930-ஐ அழைத்து இணைய குற்றப் புகார் தளத்திலும் புகாரளிக்கவும்.'] },
      { id: 'link', icon: '🔗', title: 'சந்தேகமான இணைப்பைத் திறந்துவிட்டேன்', urgent: false, steps: ['பக்கத்தை மூடுங்கள். தகவல்களை உள்ளிடவோ, கோப்புகளைப் பதிவிறக்கவோ, அனுமதிகளை வழங்கவோ வேண்டாம்.', 'கடவுச்சொல்லை உள்ளிட்டிருந்தால் நம்பகமான சாதனத்தில் அதை மாற்றி, கிடைக்கும் கூடுதல் கணக்குப் பாதுகாப்பை இயக்கவும்.', 'செயலியை நிறுவியிருந்தாலோ தொலைநிலை அணுகலை வழங்கியிருந்தாலோ தொடர்பைத் துண்டித்து செயலியை நீக்கவும். வங்கி விவரங்கள் வெளிப்பட்டிருக்கலாம் என்றால் வங்கியைத் தொடர்புகொள்ளவும்.', 'வழக்கமற்ற கணக்கு செயல்பாடுகளைக் கவனிக்கவும். பணம் இழந்திருந்தால் அல்லது கட்டண விவரங்கள் தவறாகப் பயன்படுத்தப்பட்டிருந்தால் வங்கியையும் 1930-ஐயும் தொடர்புகொள்ளவும்.'] },
      { id: 'call', icon: '📞', title: 'சந்தேகமான அழைப்பு அல்லது செய்தி வந்தது', urgent: false, steps: ['பதிலளிப்பதை நிறுத்துங்கள். OTP, PIN, கடவுச்சொல், அட்டை விவரங்கள் அல்லது அடையாள ஆவணங்களைப் பகிர வேண்டாம்.', 'செய்தியில் உள்ள எண்ணை மீண்டும் அழைக்க வேண்டாம். நிறுவனத்தின் அதிகாரப்பூர்வ தொடர்பு விவரங்களை நீங்களே கண்டறியுங்கள்.', 'தொலைபேசி அல்லது செய்தி செயலியில் அனுப்புநரைத் தடுத்து புகாரளிக்கவும்.', 'தகவலைப் பகிர்ந்திருந்தாலோ பணம் இழந்திருந்தாலோ வங்கியைத் தொடர்புகொண்டு 1930 / இணைய குற்றப் புகார் தளத்தில் புகாரளிக்கவும்.'] },
      { id: 'device', icon: '📱', title: 'யாரோ என் தொலைபேசியை அணுகியிருக்கலாம்', urgent: true, steps: ['திரைப் பகிர்வு அமர்வை முடித்து அறிமுகமில்லாத அழைப்பாளருடனான தொடர்பைத் துண்டிக்கவும். அவர்களின் அடுத்த வழிமுறைகளைப் பின்பற்ற வேண்டாம்.', 'நம்பகமான சாதனத்தில் முக்கிய கடவுச்சொற்களை மாற்றி, வங்கி அல்லது பணப்பரிவர்த்தனை செயலிகள் வெளிப்பட்டிருக்கலாம் என்றால் வங்கியைத் தொடர்புகொள்ளுங்கள்.', 'சமீபத்தில் நிறுவிய செயலிகளைப் பார்த்து அறியாதவற்றை நீக்குங்கள். உறுதியாகத் தெரியாவிட்டால் நம்பகமான தொழில்நுட்ப நிபுணரிடம் உதவி பெறுங்கள்.', 'நிதி இழப்பு இருந்தால் வங்கி, 1930 மற்றும் இணைய குற்றப் புகார் தளத்தில் விரைவாகப் புகாரளிக்கவும்.'] },
    ],
    urgent: 'விரைவாகச் செயல்படுங்கள்', checklist: 'அடுத்து செய்ய வேண்டியவை', official: 'அதிகாரப்பூர்வ புகார் வழிகள்', call: 'நிதி இணைய மோசடிக்கு 1930-ஐ அழைக்கவும்', portal: 'இணைய குற்றப் புகார் தளத்தைத் திறக்கவும்', bank: 'வங்கி செயலி அல்லது அட்டையில் உள்ள அதிகாரப்பூர்வ எண்ணைப் பயன்படுத்தவும்', reset: 'வேறு சூழலைத் தேர்ந்தெடுக்கவும்', reminder: 'முக்கிய நினைவூட்டல்', reminderText: 'OTP, UPI PIN, அட்டை PIN அல்லது கடவுச்சொல்லை யாரிடமும் பகிர வேண்டாம். உண்மையான உதவிப் பணியாளர் இவற்றைக் கேட்க மாட்டார்.',
  },
}

export default function HelpCenter() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage?.startsWith('ta') ? 'ta' : 'en'
  const ui = HELP[language]
  const [selectedId, setSelectedId] = useState(null)
  const selected = ui.situations.find((item) => item.id === selectedId)

  return (
    <div className="help-center-page">
      <div className="help-center-topline"><Link to="/" className="back">← {language === 'ta' ? 'முகப்புக்குத் திரும்பவும்' : 'Back to dashboard'}</Link><span className="lab-kicker">{ui.eyebrow}</span></div>
      <section className="help-hero"><div><p className="eyebrow">{ui.eyebrow}</p><h1>{ui.title}</h1><p>{ui.intro}</p></div><div className="help-hero-icon" aria-hidden="true">✚</div></section>
      {!selected ? (
        <section className="help-choice-section"><div className="section-heading"><div><p className="eyebrow">{ui.choose}</p><h2>{ui.choose}</h2><p className="scenario-subheading">{ui.note}</p></div></div><div className="help-choice-grid">{ui.situations.map((item) => <button className="help-choice-card" key={item.id} onClick={() => setSelectedId(item.id)}><span className="help-choice-icon">{item.icon}</span><strong>{item.title}</strong><span className="help-choice-arrow">→</span></button>)}</div></section>
      ) : (
        <section className="help-steps-layout">
          <div className="help-steps-main"><div className="help-selected-heading"><span className="help-choice-icon">{selected.icon}</span><div><p className="eyebrow">{selected.urgent ? ui.urgent : ui.checklist}</p><h2>{selected.title}</h2></div></div><div className="help-step-list">{selected.steps.map((step, index) => <article className="help-step" key={step}><span className="help-step-number">{index + 1}</span><p>{step}</p></article>)}</div><button className="btn btn-outline" onClick={() => setSelectedId(null)}>← {ui.reset}</button></div>
          <aside className="help-urgent-card"><p className="eyebrow">{ui.official}</p><a className="help-call-link" href="tel:1930"><span>☎</span><strong>{ui.call}</strong><small>1930</small></a><a className="help-portal-link" href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">{ui.portal} ↗</a><p className="help-bank-link">{ui.bank}</p></aside>
        </section>
      )}
      <aside className="help-reminder"><span aria-hidden="true">🛡️</span><div><strong>{ui.reminder}</strong><p>{ui.reminderText}</p></div></aside>
      <p className="help-disclaimer">{language === 'ta' ? 'இந்த வழிகாட்டி பொதுவான விழிப்புணர்வுக்காக மட்டுமே. உங்கள் வங்கி மற்றும் அதிகாரப்பூர்வ அமைப்புகளின் வழிமுறைகளையும் பின்பற்றுங்கள்.' : 'This guide is for general awareness. Also follow the instructions of your bank and the relevant official authorities.'}</p>
    </div>
  )
}
