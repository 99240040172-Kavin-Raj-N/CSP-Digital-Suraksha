export const SCAM_SCENARIOS = [
  {
    id: 'bank-kyc', icon: '🏦', category: 'bank', risk: 'high',
    title: { en: 'The urgent KYC warning', ta: 'அவசர KYC எச்சரிக்கை' },
    subtitle: { en: 'A message claims your bank account will be blocked today.', ta: 'இன்று உங்கள் வங்கிக் கணக்கு முடக்கப்படும் என்று ஒரு செய்தி கூறுகிறது.' },
    sender: 'BANK-ALERT',
    message: { en: 'URGENT: Your account will be blocked today. Complete your KYC immediately: secure-bank-update.example', ta: 'அவசரம்: உங்கள் கணக்கு இன்று முடக்கப்படும். உடனே KYC புதுப்பிக்கவும்: secure-bank-update.example' },
    context: { en: 'You were not expecting this message. It creates pressure and asks you to use a link.', ta: 'இந்தச் செய்தியை நீங்கள் எதிர்பார்க்கவில்லை. இது அவசரத்தை உருவாக்கி ஒரு இணைப்பைப் பயன்படுத்தச் சொல்கிறது.' },
    steps: [
      {
        prompt: { en: 'What is the safest first move?', ta: 'முதலில் செய்ய வேண்டிய பாதுகாப்பான செயல் எது?' },
        choices: [
          { label: { en: 'Tap the link before the account is blocked', ta: 'கணக்கு முடக்கப்படுவதற்கு முன் இணைப்பைத் திறக்கவும்' }, score: 0, next: 1, feedback: { en: 'A message link can lead to a fake banking page. Urgency is a common pressure tactic.', ta: 'செய்தியில் உள்ள இணைப்பு போலி வங்கி பக்கத்திற்குக் கொண்டு செல்லலாம். அவசரப்படுத்துவது மோசடியில் பொதுவான உத்தி.' } },
          { label: { en: 'Call the phone number in the message', ta: 'செய்தியில் உள்ள தொலைபேசி எண்ணை அழைக்கவும்' }, score: 2, next: 1, feedback: { en: 'The number may belong to the sender. Do not use contact details supplied in a suspicious message.', ta: 'அந்த எண் மோசடி செய்பவருக்குச் சொந்தமானதாக இருக்கலாம். சந்தேகச் செய்தியில் உள்ள தொடர்பு விவரங்களைப் பயன்படுத்த வேண்டாம்.' } },
          { label: { en: 'Open your bank’s official app independently', ta: 'வங்கியின் அதிகாரப்பூர்வ செயலியைத் தனியாகத் திறக்கவும்' }, score: 10, next: 2, feedback: { en: 'Good choice. Use an app already installed or contact details from your bank card or official website.', ta: 'சரியான தேர்வு. ஏற்கனவே நிறுவிய செயலி அல்லது வங்கி அட்டை / அதிகாரப்பூர்வ இணையதளத்தில் உள்ள தொடர்பு விவரங்களைப் பயன்படுத்தவும்.' } },
        ],
      },
      {
        prompt: { en: 'The link opens a page asking for your card number, password and OTP. What now?', ta: 'இணைப்பில் திறந்த பக்கம் அட்டை எண், கடவுச்சொல் மற்றும் OTP கேட்கிறது. இப்போது என்ன செய்வீர்கள்?' },
        choices: [
          { label: { en: 'Enter the details to keep the account active', ta: 'கணக்கைச் செயல்பாட்டில் வைத்திருக்க விவரங்களை உள்ளிடவும்' }, score: 0, next: null, feedback: { en: 'Never enter banking credentials or OTPs on a page reached through an unsolicited message.', ta: 'எதிர்பாராத செய்தி வழியாகத் திறந்த பக்கத்தில் வங்கி விவரங்களையோ OTP-யையோ உள்ளிட வேண்டாம்.' } },
          { label: { en: 'Close the page and verify with the bank directly', ta: 'பக்கத்தை மூடி வங்கியிடம் நேரடியாகச் சரிபார்க்கவும்' }, score: 10, next: null, feedback: { en: 'Exactly. Do not enter anything. Verify using the bank’s official app, website or number on your card.', ta: 'சரியான செயல். எதையும் உள்ளிட வேண்டாம். அதிகாரப்பூர்வ செயலி, இணையதளம் அல்லது அட்டையில் உள்ள எண்ணைப் பயன்படுத்திச் சரிபார்க்கவும்.' } },
        ],
      },
      {
        prompt: { en: 'Your bank app shows no KYC warning. What should you do with the message?', ta: 'வங்கி செயலியில் KYC எச்சரிக்கை இல்லை. அந்தச் செய்தியை என்ன செய்வீர்கள்?' },
        choices: [
          { label: { en: 'Report it through the bank’s official channel, then delete it', ta: 'வங்கியின் அதிகாரப்பூர்வ வழியில் புகாரளித்து, பின்னர் நீக்கவும்' }, score: 10, next: null, feedback: { en: 'Good. Reporting helps the bank warn others. You can also block the sender.', ta: 'நன்று. புகாரளிப்பதால் வங்கி மற்றவர்களையும் எச்சரிக்க முடியும். அனுப்புநரையும் தடுக்கலாம்.' } },
          { label: { en: 'Reply and ask the sender to prove they are from the bank', ta: 'அனுப்புநர் வங்கியைச் சேர்ந்தவர் என்பதை நிரூபிக்கச் சொல்லிப் பதிலளிக்கவும்' }, score: 2, next: null, feedback: { en: 'Avoid engaging with suspicious senders. Verify independently instead.', ta: 'சந்தேகமான அனுப்புநருடன் உரையாட வேண்டாம். தனியாக அதிகாரப்பூர்வமாகச் சரிபார்க்கவும்.' } },
        ],
      },
    ],
  },
  {
    id: 'upi-collect', icon: '💸', category: 'upi', risk: 'high',
    title: { en: 'The UPI collect request', ta: 'UPI பணம் பெறும் கோரிக்கை' },
    subtitle: { en: 'A stranger says you must approve a request to receive money.', ta: 'பணம் பெற ஒரு கோரிக்கையை ஏற்க வேண்டும் என்று ஒருவர் கூறுகிறார்.' },
    sender: 'UPI REQUEST',
    message: { en: 'You have a request to pay ₹4,999. Approve with your UPI PIN to receive your refund.', ta: '₹4,999 செலுத்தக் கோரிக்கை வந்துள்ளது. பணத்தைத் திரும்பப் பெற UPI PIN உள்ளிடவும்.' },
    context: { en: 'You were told that a payment request is actually a refund. You did not initiate this request.', ta: 'பணம் செலுத்தும் கோரிக்கை பணத்தைத் திரும்பப் பெறுவதற்கானது என்று கூறப்படுகிறது. இந்தக் கோரிக்கையை நீங்கள் தொடங்கவில்லை.' },
    steps: [
      {
        prompt: { en: 'What does entering your UPI PIN do?', ta: 'UPI PIN உள்ளிடுவதால் என்ன நடக்கும்?' },
        choices: [
          { label: { en: 'It confirms that I am receiving money', ta: 'நான் பணம் பெறுவதை உறுதிப்படுத்தும்' }, score: 0, next: 1, feedback: { en: 'Important: entering a UPI PIN generally authorises a payment from your account. It is not needed to receive money.', ta: 'முக்கியம்: UPI PIN உள்ளிடுவது பொதுவாக உங்கள் கணக்கிலிருந்து பணம் செலுத்த அனுமதிக்கிறது. பணம் பெற PIN தேவையில்லை.' } },
          { label: { en: 'It authorises a payment, so I should reject an unexpected request', ta: 'அது பணம் செலுத்த அனுமதிக்கும்; எதிர்பாராத கோரிக்கையை நிராகரிக்க வேண்டும்' }, score: 10, next: 2, feedback: { en: 'Correct. Never enter your UPI PIN to receive money. Reject requests you did not initiate.', ta: 'சரி. பணம் பெற UPI PIN உள்ளிட வேண்டாம். நீங்கள் தொடங்காத கோரிக்கைகளை நிராகரிக்கவும்.' } },
        ],
      },
      {
        prompt: { en: 'You accidentally approved it. What should you do immediately?', ta: 'தவறுதலாக ஏற்றுவிட்டீர்கள். உடனடியாக என்ன செய்ய வேண்டும்?' },
        choices: [
          { label: { en: 'Contact your bank / UPI app support and report the transaction quickly', ta: 'வங்கி / UPI செயலி உதவியைத் தொடர்புகொண்டு பரிவர்த்தனையை விரைவாகப் புகாரளிக்கவும்' }, score: 10, next: null, feedback: { en: 'Act quickly. Contact your bank through its official channel and report suspected financial cyber fraud at 1930.', ta: 'விரைவாகச் செயல்படுங்கள். அதிகாரப்பூர்வ வழியில் வங்கியைத் தொடர்புகொண்டு, சந்தேகமான நிதி இணைய மோசடியை 1930-ல் புகாரளிக்கவும்.' } },
          { label: { en: 'Wait to see whether the money returns', ta: 'பணம் திரும்ப வருகிறதா என்று காத்திருக்கவும்' }, score: 0, next: null, feedback: { en: 'Do not wait. Report the transaction and contact your bank as soon as possible.', ta: 'காத்திருக்க வேண்டாம். பரிவர்த்தனையைப் புகாரளித்து விரைவில் வங்கியைத் தொடர்புகொள்ளவும்.' } },
        ],
      },
      {
        prompt: { en: 'The sender says, “Enter your PIN to receive the refund.” What is safest?', ta: '“பணம் திரும்பப் பெற PIN உள்ளிடுங்கள்” என்று அனுப்புநர் கூறுகிறார். பாதுகாப்பானது எது?' },
        choices: [
          { label: { en: 'Decline the request and verify independently', ta: 'கோரிக்கையை நிராகரித்து தனியாகச் சரிபார்க்கவும்' }, score: 10, next: null, feedback: { en: 'Correct. A refund does not require you to approve an incoming collect request with your PIN.', ta: 'சரி. பணத்தைத் திரும்பப் பெற PIN மூலம் பணம் செலுத்தும் கோரிக்கையை ஏற்க வேண்டியதில்லை.' } },
          { label: { en: 'Enter the PIN because the sender sounds confident', ta: 'அனுப்புநர் நம்பிக்கையாகப் பேசுவதால் PIN உள்ளிடவும்' }, score: 0, next: null, feedback: { en: 'Confidence is not proof. Never share or enter your PIN because someone tells you to.', ta: 'நம்பிக்கையாகப் பேசுவது ஆதாரம் அல்ல. யாராவது கூறுவதற்காக PIN பகிரவோ உள்ளிடவோ வேண்டாம்.' } },
        ],
      },
    ],
  },
  {
    id: 'remote-support', icon: '📞', category: 'calls', risk: 'high',
    title: { en: 'The fake customer-care call', ta: 'போலி வாடிக்கையாளர் சேவை அழைப்பு' },
    subtitle: { en: 'A caller offers to fix a bank issue using a screen-sharing app.', ta: 'திரைப் பகிர்வு செயலி மூலம் வங்கி பிரச்சினையைச் சரிசெய்வதாக ஒருவர் அழைக்கிறார்.' },
    sender: 'UNKNOWN CALLER',
    message: { en: 'I am from bank support. Install this screen-sharing app and tell me the code so I can fix your account.', ta: 'நான் வங்கி உதவிப் பிரிவிலிருந்து பேசுகிறேன். இந்தத் திரைப் பகிர்வு செயலியை நிறுவி குறியீட்டைச் சொல்லுங்கள்; கணக்கைச் சரிசெய்கிறேன்.' },
    context: { en: 'You did not contact the bank. The caller wants access to your phone.', ta: 'நீங்கள் வங்கியைத் தொடர்புகொள்ளவில்லை. அழைப்பாளர் உங்கள் தொலைபேசியை அணுக விரும்புகிறார்.' },
    steps: [
      {
        prompt: { en: 'What should you do?', ta: 'நீங்கள் என்ன செய்ய வேண்டும்?' },
        choices: [
          { label: { en: 'Install the app so support can help faster', ta: 'விரைவாக உதவ செயலியை நிறுவவும்' }, score: 0, next: 1, feedback: { en: 'Unrequested remote-access tools can let a stranger see or control your phone. Do not install them on a caller’s instruction.', ta: 'கோரப்படாத தொலைநிலை அணுகல் செயலிகள் அந்நியருக்கு உங்கள் தொலைபேசியைப் பார்க்க அல்லது கட்டுப்படுத்த வாய்ப்பளிக்கலாம். அழைப்பாளர் கூறுவதற்காக நிறுவ வேண்டாம்.' } },
          { label: { en: 'End the call and contact the bank using its official number', ta: 'அழைப்பை முடித்து அதிகாரப்பூர்வ எண்ணில் வங்கியைத் தொடர்புகொள்ளவும்' }, score: 10, next: 2, feedback: { en: 'Good decision. A genuine support team does not need you to hand over control of your device.', ta: 'சரியான முடிவு. உண்மையான உதவிக் குழுவிற்கு உங்கள் சாதனக் கட்டுப்பாட்டை ஒப்படைக்கத் தேவையில்லை.' } },
          { label: { en: 'Ask the caller for an employee ID', ta: 'பணியாளர் அடையாள எண்ணைக் கேட்கவும்' }, score: 3, next: 1, feedback: { en: 'An ID can be invented. End the call and verify through a contact channel you find independently.', ta: 'அடையாள எண்ணை உருவாக்கிக் கூறலாம். அழைப்பை முடித்து நீங்களே கண்டறியும் அதிகாரப்பூர்வ வழியில் சரிபார்க்கவும்.' } },
        ],
      },
      {
        prompt: { en: 'The app is installed. The caller asks you to share the access code and open your banking app.', ta: 'செயலி நிறுவப்பட்டுள்ளது. அணுகல் குறியீட்டைப் பகிர்ந்து வங்கி செயலியைத் திறக்க அழைப்பாளர் கூறுகிறார்.' },
        choices: [
          { label: { en: 'Share the code and follow the caller’s steps', ta: 'குறியீட்டைப் பகிர்ந்து அழைப்பாளர் கூறுவதைச் செய்யவும்' }, score: 0, next: null, feedback: { en: 'This could expose messages, passwords or banking activity. Stop the interaction immediately.', ta: 'இதனால் செய்திகள், கடவுச்சொற்கள் அல்லது வங்கி செயல்பாடுகள் வெளிப்படலாம். உடனே தொடர்பை நிறுத்தவும்.' } },
          { label: { en: 'Disconnect, remove the app, and contact the bank from a trusted channel', ta: 'தொடர்பைத் துண்டித்து செயலியை நீக்கி நம்பகமான வழியில் வங்கியைத் தொடர்புகொள்ளவும்' }, score: 10, next: null, feedback: { en: 'Correct. If you granted access or shared credentials, tell the bank immediately and change affected passwords from a trusted device.', ta: 'சரி. அணுகலை வழங்கியிருந்தாலோ விவரங்களைப் பகிர்ந்திருந்தாலோ உடனே வங்கியிடம் தெரிவித்து நம்பகமான சாதனத்தில் கடவுச்சொற்களை மாற்றவும்.' } },
        ],
      },
      {
        prompt: { en: 'You ended the call. How do you confirm whether there is a real issue?', ta: 'அழைப்பை முடித்துவிட்டீர்கள். உண்மையில் பிரச்சினை உள்ளதா என்பதை எப்படிச் சரிபார்ப்பீர்கள்?' },
        choices: [
          { label: { en: 'Call the number printed on your bank card or shown in its official app', ta: 'வங்கி அட்டையில் அல்லது அதிகாரப்பூர்வ செயலியில் உள்ள எண்ணை அழைக்கவும்' }, score: 10, next: null, feedback: { en: 'Exactly. Find the contact details yourself rather than trusting an incoming caller.', ta: 'சரியாகும். வரும் அழைப்பை நம்பாமல் தொடர்பு விவரங்களை நீங்களே கண்டறியுங்கள்.' } },
          { label: { en: 'Call the same number back', ta: 'அதே எண்ணை மீண்டும் அழைக்கவும்' }, score: 0, next: null, feedback: { en: 'Do not rely on the caller’s number. Use the bank’s independently verified contact details.', ta: 'அழைப்பாளரின் எண்ணை நம்ப வேண்டாம். வங்கியின் சரிபார்க்கப்பட்ட தொடர்பு விவரங்களைப் பயன்படுத்தவும்.' } },
        ],
      },
    ],
  },
  {
    id: 'delivery-link', icon: '📦', category: 'messages', risk: 'medium',
    title: { en: 'The parcel delivery fee', ta: 'பார்சல் விநியோகக் கட்டணம்' },
    subtitle: { en: 'A delivery message asks you to pay a small fee through a link.', ta: 'சிறிய கட்டணத்தை இணைப்பு வழியாகச் செலுத்துமாறு விநியோகச் செய்தி கேட்கிறது.' },
    sender: 'PARCEL-UPDATE',
    message: { en: 'Delivery failed. Pay ₹25 redelivery fee now or your parcel will be returned: parcel-track.example', ta: 'விநியோகம் தோல்வியடைந்தது. பார்சல் திரும்பிச் செல்லும் முன் ₹25 மீண்டும் விநியோகக் கட்டணத்தைச் செலுத்தவும்: parcel-track.example' },
    context: { en: 'You may be expecting a parcel, but the message includes an unfamiliar payment link.', ta: 'நீங்கள் பார்சலை எதிர்பார்த்திருக்கலாம். ஆனால் செய்தியில் அறிமுகமில்லாத கட்டண இணைப்பு உள்ளது.' },
    steps: [
      {
        prompt: { en: 'How can you check the delivery?', ta: 'விநியோகத்தை எப்படிச் சரிபார்ப்பீர்கள்?' },
        choices: [
          { label: { en: 'Pay the small fee because it is only ₹25', ta: '₹25 மட்டுமே என்பதால் கட்டணத்தைச் செலுத்தவும்' }, score: 0, next: 1, feedback: { en: 'A small amount can be used to collect card or UPI details. The amount does not make the link safe.', ta: 'சிறிய தொகை மூலம் அட்டை அல்லது UPI விவரங்களைப் பெற முயற்சிக்கலாம். குறைந்த தொகை என்பதால் இணைப்பு பாதுகாப்பானது ஆகாது.' } },
          { label: { en: 'Check the order in the seller or courier’s official app / website', ta: 'விற்பனையாளர் அல்லது கூரியரின் அதிகாரப்பூர்வ செயலி / இணையதளத்தில் சரிபார்க்கவும்' }, score: 10, next: 2, feedback: { en: 'Best choice. Open the official app yourself or enter its known web address; do not use the message link.', ta: 'சிறந்த தேர்வு. அதிகாரப்பூர்வ செயலியைத் தனியாகத் திறக்கவும் அல்லது தெரிந்த இணைய முகவரியை உள்ளிடவும்; செய்தி இணைப்பைப் பயன்படுத்த வேண்டாம்.' } },
          { label: { en: 'Forward the link to someone and ask them to try it', ta: 'இணைப்பை ஒருவருக்கு அனுப்பி திறக்கச் சொல்லவும்' }, score: 1, next: 1, feedback: { en: 'That can put someone else at risk. Verify with the courier through its official channel.', ta: 'இதனால் மற்றொருவரும் ஆபத்தில் சிக்கலாம். கூரியரின் அதிகாரப்பூர்வ வழியில் சரிபார்க்கவும்.' } },
        ],
      },
      {
        prompt: { en: 'The page asks for your card number and UPI PIN to collect the fee.', ta: 'கட்டணத்தைப் பெற அட்டை எண் மற்றும் UPI PIN கேட்கப்படுகிறது.' },
        choices: [
          { label: { en: 'Enter the details to complete delivery', ta: 'விநியோகத்தை முடிக்க விவரங்களை உள்ளிடவும்' }, score: 0, next: null, feedback: { en: 'Do not enter your UPI PIN or card details on an unexpected page. Close it.', ta: 'எதிர்பாராத பக்கத்தில் UPI PIN அல்லது அட்டை விவரங்களை உள்ளிட வேண்டாம். பக்கத்தை மூடவும்.' } },
          { label: { en: 'Close the page and report the suspicious message', ta: 'பக்கத்தை மூடி சந்தேகச் செய்தியைப் புகாரளிக்கவும்' }, score: 10, next: null, feedback: { en: 'Correct. Report it to the courier / platform through official channels and delete the message.', ta: 'சரி. அதிகாரப்பூர்வ வழியில் கூரியர் / தளத்திடம் புகாரளித்து செய்தியை நீக்கவும்.' } },
        ],
      },
      {
        prompt: { en: 'The official tracking page shows your parcel is moving normally. What next?', ta: 'அதிகாரப்பூர்வ கண்காணிப்பு பக்கத்தில் பார்சல் வழக்கம்போல் வருகிறது. அடுத்து?' },
        choices: [
          { label: { en: 'Ignore and delete the suspicious message', ta: 'சந்தேகச் செய்தியைப் புறக்கணித்து நீக்கவும்' }, score: 10, next: null, feedback: { en: 'Good. You verified the information independently and avoided the unknown payment link.', ta: 'நன்று. தகவலைத் தனியாகச் சரிபார்த்து அறிமுகமில்லாத கட்டண இணைப்பைத் தவிர்த்தீர்கள்.' } },
          { label: { en: 'Reply to the sender with my tracking number', ta: 'கண்காணிப்பு எண்ணை அனுப்புநருக்குப் பதிலளிக்கவும்' }, score: 0, next: null, feedback: { en: 'Do not share personal order details with an unverified sender. Keep communication in the official app.', ta: 'சரிபார்க்கப்படாத அனுப்புநருடன் தனிப்பட்ட ஆர்டர் விவரங்களைப் பகிர வேண்டாம். அதிகாரப்பூர்வ செயலியில் தொடர்பு கொள்ளவும்.' } },
        ],
      },
    ],
  },
]

export const DAILY_CHALLENGES = [
  {
    id: 'otp',
    en: { question: 'A caller says they need your OTP to stop a fraudulent transaction. What should you do?', options: ['Share it quickly', 'End the call and contact your bank independently', 'Send a screenshot of the message'], answer: 1, why: 'Banks and legitimate support staff should never ask you to disclose your OTP over a call.' },
    ta: { question: 'மோசடி பரிவர்த்தனையை நிறுத்த உங்கள் OTP தேவை என்று ஒருவர் அழைக்கிறார். என்ன செய்வீர்கள்?', options: ['உடனே பகிர்வேன்', 'அழைப்பை முடித்து வங்கியை நேரடியாகத் தொடர்புகொள்வேன்', 'செய்தியின் ஸ்கிரீன்ஷாட்டை அனுப்புவேன்'], answer: 1, why: 'வங்கிகளும் உண்மையான உதவிப் பணியாளர்களும் தொலைபேசியில் OTP கேட்கக் கூடாது.' },
  },
  {
    id: 'upi',
    en: { question: 'Someone sends you a UPI collect request and says it will credit money to you. What is true?', options: ['Enter PIN to receive money', 'A UPI PIN generally authorises a payment', 'Share PIN only with known people'], answer: 1, why: 'A UPI PIN is used to authorise a payment. You do not need it to receive money.' },
    ta: { question: 'பணம் வரவு வைக்கப்படும் என்று கூறி ஒருவர் UPI collect கோரிக்கை அனுப்புகிறார். எது சரி?', options: ['பணம் பெற PIN உள்ளிட வேண்டும்', 'UPI PIN பொதுவாக பணம் செலுத்த அனுமதிக்கிறது', 'தெரிந்தவர்களிடம் மட்டும் PIN பகிரலாம்'], answer: 1, why: 'UPI PIN பணம் செலுத்த அனுமதிக்கப் பயன்படுகிறது. பணம் பெற அது தேவையில்லை.' },
  },
  {
    id: 'links',
    en: { question: 'You receive an unexpected bank link. What is the safest way to check it?', options: ['Open it in private mode', 'Ask the sender if it is genuine', 'Open the bank app or website independently'], answer: 2, why: 'Find the official channel yourself. Do not use links or phone numbers in unexpected messages.' },
    ta: { question: 'எதிர்பாராத வங்கி இணைப்பு வருகிறது. அதைச் சரிபார்க்க பாதுகாப்பான வழி எது?', options: ['Private mode-ல் திறக்கவும்', 'அனுப்புநரிடம் உண்மையா என்று கேட்கவும்', 'வங்கி செயலி அல்லது இணையதளத்தைத் தனியாகத் திறக்கவும்'], answer: 2, why: 'அதிகாரப்பூர்வ வழியை நீங்களே கண்டறியுங்கள். எதிர்பாராத செய்தியில் உள்ள இணைப்பு அல்லது எண்ணைப் பயன்படுத்த வேண்டாம்.' },
  },
  {
    id: 'remote',
    en: { question: 'A support caller asks you to install a screen-sharing app. What should you do?', options: ['Install it to save time', 'End the call and contact the company through an official channel', 'Give the caller your phone unlock code'], answer: 1, why: 'An unsolicited caller should not get remote access to your device.' },
    ta: { question: 'திரைப் பகிர்வு செயலியை நிறுவுமாறு உதவிப் பணியாளர் ஒருவர் கேட்கிறார். என்ன செய்வீர்கள்?', options: ['நேரத்தைச் சேமிக்க நிறுவுவேன்', 'அழைப்பை முடித்து அதிகாரப்பூர்வ வழியில் நிறுவனத்தைத் தொடர்புகொள்வேன்', 'தொலைபேசி திறப்பு குறியீட்டைத் தருவேன்'], answer: 1, why: 'எதிர்பாராத அழைப்பாளருக்கு உங்கள் சாதனத்தின் தொலைநிலை அணுகலை வழங்க வேண்டாம்.' },
  },
  {
    id: 'pressure',
    en: { question: 'A message says you must act in five minutes or lose access to an account. What is this often designed to do?', options: ['Help you save time', 'Pressure you into acting without checking', 'Confirm the message is official'], answer: 1, why: 'Scammers use urgency and fear to stop people from verifying information.' },
    ta: { question: 'ஐந்து நிமிடங்களில் செயல்படாவிட்டால் கணக்கு முடக்கப்படும் என்று செய்தி வருகிறது. இது எதற்காகப் பயன்படுத்தப்படுகிறது?', options: ['நேரத்தைச் சேமிக்க', 'சரிபார்க்காமல் அவசரமாகச் செயல்பட வைக்க', 'செய்தி அதிகாரப்பூர்வமானது என்பதை உறுதிப்படுத்த'], answer: 1, why: 'தகவலைச் சரிபார்க்க விடாமல் அவசரமும் பயமும் உருவாக்குவது மோசடியில் பொதுவான உத்தி.' },
  },
]
