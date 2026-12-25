export const PASS_MARK = 3

export const MISSIONS = [
  {
    id: "phone",
    icon: "📱",
    title: "Smartphone Basics",
    summary: "Learn to use your smartphone safely and confidently.",
    badge: { name: "Phone Pro", icon: "📱" },
    lessons: [
      {
        en: {
          title: "Know your phone",
          body: [
            "Your smartphone can make calls, send messages, take photos and access the internet.",
            "The home screen contains app icons. Tap an icon once to open an app. Use the back button or gesture to return.",
          ],
          remember: "Only install apps from the official Google Play Store or Apple App Store.",
        },
        ta: {
          title: "உங்கள் கைபேசியை அறிந்துகொள்ளுங்கள்",
          body: [
            "உங்கள் ஸ்மார்ட்போன் மூலம் அழைப்புகள் செய்யலாம், செய்திகள் அனுப்பலாம், புகைப்படங்கள் எடுக்கலாம், இணையத்தைப் பயன்படுத்தலாம்.",
            "முகப்புத் திரையில் செயலிகளின் குறியீடுகள் இருக்கும். ஒரு செயலியைத் திறக்க அதன் குறியீட்டை ஒருமுறை தொடுங்கள். மீண்டும் செல்ல Back பொத்தானைப் பயன்படுத்துங்கள்.",
          ],
          remember:
            "Google Play Store அல்லது Apple App Store போன்ற அதிகாரப்பூர்வ இடங்களிலிருந்து மட்டுமே செயலிகளை நிறுவுங்கள்.",
        },
      },
      {
        en: {
          title: "Adjust volume and brightness",
          body: [
            "Use the volume buttons on the side of your phone to increase or decrease sound.",
            "Swipe down from the top of the screen to find brightness and other quick settings. Increasing brightness can make text easier to read.",
          ],
          remember: "Adjust brightness and volume to a comfortable level.",
        },
        ta: {
          title: "ஒலி மற்றும் திரை வெளிச்சத்தை மாற்றுங்கள்",
          body: [
            "கைபேசியின் பக்கத்தில் உள்ள ஒலி பொத்தான்களைப் பயன்படுத்தி சத்தத்தைக் கூட்டலாம் அல்லது குறைக்கலாம்.",
            "திரையின் மேலிருந்து கீழே விரலை நகர்த்தினால் வெளிச்சம் உள்ளிட்ட விரைவு அமைப்புகளைக் காணலாம். எழுத்துகளைத் தெளிவாகப் படிக்க வெளிச்சத்தை மாற்றுங்கள்.",
          ],
          remember: "உங்களுக்கு வசதியான அளவில் ஒலியையும் திரை வெளிச்சத்தையும் அமைத்துக்கொள்ளுங்கள்.",
        },
      },
      {
        en: {
          title: "Connect to the internet",
          body: [
            "Wi-Fi connects your phone to a wireless internet network. Mobile data uses your SIM card connection.",
            "Avoid banking and payment activities on public Wi-Fi. Use your own mobile data or a trusted private network instead.",
          ],
          remember: "Use a trusted network for banking and payments.",
        },
        ta: {
          title: "இணையத்துடன் இணைக்கவும்",
          body: [
            "Wi-Fi மூலம் கைபேசியை வயர்லெஸ் இணையத்துடன் இணைக்கலாம். Mobile Data உங்கள் SIM கார்டின் இணைய இணைப்பைப் பயன்படுத்துகிறது.",
            "பொது Wi-Fi பயன்படுத்தும்போது வங்கி மற்றும் பணப் பரிவர்த்தனைகளைத் தவிர்க்கவும். அதற்குப் பதிலாக உங்கள் மொபைல் டேட்டா அல்லது நம்பகமான தனிப்பட்ட இணையத்தைப் பயன்படுத்துங்கள்.",
          ],
          remember: "வங்கி மற்றும் பணப் பரிவர்த்தனைகளுக்கு நம்பகமான இணைய இணைப்பைப் பயன்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "Lock your phone",
          body: [
            "A screen lock helps prevent other people from opening your phone without permission.",
            "Set a PIN, password or pattern that others cannot easily guess. Do not share it with strangers.",
          ],
          remember: "Always keep a screen lock enabled.",
        },
        ta: {
          title: "கைபேசியைப் பூட்டுங்கள்",
          body: [
            "Screen Lock உங்கள் அனுமதியின்றி மற்றவர்கள் கைபேசியைப் பயன்படுத்துவதைத் தடுக்க உதவும்.",
            "மற்றவர்கள் எளிதில் யூகிக்க முடியாத PIN, கடவுச்சொல் அல்லது Pattern அமைக்கவும். அதைத் தெரியாதவர்களிடம் பகிர வேண்டாம்.",
          ],
          remember: "எப்போதும் Screen Lock பயன்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "Update your phone",
          body: [
            "Phone updates can fix security problems and improve how your device works.",
            "Install updates through your phone settings. Avoid update links sent by unknown people through messages.",
          ],
          remember: "Install updates through your phone settings, not unknown links.",
        },
        ta: {
          title: "கைபேசியைப் புதுப்பிக்கவும்",
          body: [
            "கைபேசி புதுப்பிப்புகள் பாதுகாப்புக் குறைகளைச் சரிசெய்து, கைபேசி சிறப்பாகச் செயல்பட உதவும்.",
            "கைபேசியின் Settings வழியாக புதுப்பிப்புகளை நிறுவுங்கள். தெரியாதவர்கள் செய்தியில் அனுப்பும் Update இணைப்புகளைத் திறக்க வேண்டாம்.",
          ],
          remember: "கைபேசியின் Settings வழியாக மட்டுமே புதுப்பிப்புகளை நிறுவுங்கள்.",
        },
      },
    ],
    quiz: [
      {
        en: {
          q: "Where should you install apps from?",
          options: ["Unknown websites", "Official app stores", "Links from strangers"],
          why: "Official app stores provide a safer way to find and install apps.",
        },
        ta: {
          q: "செயலிகளை எங்கிருந்து நிறுவ வேண்டும்?",
          options: ["தெரியாத இணையதளங்கள்", "அதிகாரப்பூர்வ App Store", "தெரியாதவர்கள் அனுப்பும் இணைப்புகள்"],
          why: "அதிகாரப்பூர்வ App Store-கள் பாதுகாப்பான முறையில் செயலிகளை நிறுவ உதவுகின்றன.",
        },
        answer: 1,
      },
      {
        en: {
          q: "Which button controls the sound?",
          options: ["Volume button", "Power button", "Camera button"],
          why: "The volume buttons control the sound level.",
        },
        ta: {
          q: "ஒலியின் அளவைக் கட்டுப்படுத்தும் பொத்தான் எது?",
          options: ["Volume பொத்தான்", "Power பொத்தான்", "Camera பொத்தான்"],
          why: "Volume பொத்தான்கள் ஒலியின் அளவைக் கட்டுப்படுத்துகின்றன.",
        },
        answer: 0,
      },
      {
        en: {
          q: "Which connection is safer for banking when you are outside?",
          options: ["Unknown public Wi-Fi", "A stranger’s hotspot", "Your own mobile data"],
          why: "Your own mobile data is generally a safer choice than unknown public Wi-Fi.",
        },
        ta: {
          q: "வெளியில் இருக்கும்போது வங்கி சேவைகளுக்கு எந்த இணைய இணைப்பு சிறந்தது?",
          options: ["தெரியாத பொது Wi-Fi", "தெரியாதவரின் Hotspot", "உங்கள் Mobile Data"],
          why: "தெரியாத பொது Wi-Fi-ஐ விட உங்கள் Mobile Data பொதுவாகச் சிறந்த தேர்வாகும்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "Why should you lock your phone?",
          options: ["To save battery", "To prevent unauthorized access", "To increase internet speed"],
          why: "A screen lock helps stop others from accessing your phone without permission.",
        },
        ta: {
          q: "கைபேசியைப் பூட்டுவதன் நோக்கம் என்ன?",
          options: ["Battery சேமிக்க", "அனுமதியின்றி பிறர் பயன்படுத்துவதைத் தடுக்க", "இணைய வேகத்தை அதிகரிக்க"],
          why: "Screen Lock உங்கள் அனுமதியின்றி மற்றவர்கள் கைபேசியைப் பயன்படுத்துவதைத் தடுக்க உதவும்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "Where should you install phone updates?",
          options: ["Through phone settings", "From unknown message links", "From random websites"],
          why: "Use the update option in your phone settings.",
        },
        ta: {
          q: "கைபேசி புதுப்பிப்புகளை எங்கிருந்து நிறுவ வேண்டும்?",
          options: ["கைபேசி Settings வழியாக", "தெரியாத செய்தி இணைப்புகள் வழியாக", "ஏதாவது இணையதளத்திலிருந்து"],
          why: "கைபேசியின் Settings-இல் உள்ள Update வசதியைப் பயன்படுத்துங்கள்.",
        },
        answer: 0,
      },
    ],
  },

  {
    id: "passwords",
    icon: "🔐",
    title: "Password Safety",
    summary: "Protect your accounts with strong passwords and secure sign-in habits.",
    badge: { name: "Password Guardian", icon: "🔐" },
    lessons: [
      {
        en: {
          title: "Create strong passwords",
          body: [
            "A strong password is difficult for other people to guess. Use a long combination of words, numbers and symbols.",
            "Avoid using your name, date of birth or simple patterns such as 123456.",
          ],
          remember: "Long and unique passwords are harder to guess.",
        },
        ta: {
          title: "வலுவான கடவுச்சொல்லை உருவாக்குங்கள்",
          body: [
            "வலுவான கடவுச்சொல்லை மற்றவர்கள் எளிதில் யூகிக்க முடியாது. நீளமான சொற்கள், எண்கள் மற்றும் குறியீடுகளைப் பயன்படுத்துங்கள்.",
            "உங்கள் பெயர், பிறந்த தேதி அல்லது 123456 போன்ற எளிய எண்களைத் தவிர்க்கவும்.",
          ],
          remember: "நீளமான, ஒவ்வொரு கணக்கிற்கும் தனித்துவமான கடவுச்சொல்லைப் பயன்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "Use different passwords",
          body: [
            "Do not use the same password for every account.",
            "If one account is compromised, different passwords help protect your other accounts.",
          ],
          remember: "Use a different password for your email and banking accounts.",
        },
        ta: {
          title: "ஒவ்வொரு கணக்கிற்கும் தனித்தனி கடவுச்சொல்",
          body: [
            "எல்லா கணக்குகளுக்கும் ஒரே கடவுச்சொல்லைப் பயன்படுத்த வேண்டாம்.",
            "ஒரு கணக்கு பாதிக்கப்பட்டாலும், மற்ற கணக்குகளுக்குத் தனித்தனி கடவுச்சொற்கள் பாதுகாப்பளிக்க உதவும்.",
          ],
          remember: "Email மற்றும் வங்கி கணக்குகளுக்கு வெவ்வேறு கடவுச்சொற்களைப் பயன்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "Never share passwords or PINs",
          body: [
            "Do not share your password, ATM PIN or UPI PIN with callers, message senders or strangers.",
            "A person claiming to be from a bank or customer-care team does not need your secret PIN.",
          ],
          remember: "Keep your passwords and PINs private.",
        },
        ta: {
          title: "கடவுச்சொல் மற்றும் PIN-ஐப் பகிர வேண்டாம்",
          body: [
            "உங்கள் கடவுச்சொல், ATM PIN அல்லது UPI PIN-ஐ அழைப்பவர்களிடமோ, செய்தி அனுப்புபவர்களிடமோ, தெரியாதவர்களிடமோ பகிர வேண்டாம்.",
            "வங்கியிலிருந்து பேசுவதாகக் கூறுபவர்களுக்கும் உங்கள் ரகசிய PIN தேவையில்லை.",
          ],
          remember: "உங்கள் கடவுச்சொற்களையும் PIN-களையும் ரகசியமாக வைத்திருங்கள்.",
        },
      },
      {
        en: {
          title: "Understand OTPs",
          body: [
            "An OTP is a one-time password used to verify certain actions.",
            "Never tell an OTP to someone who calls or messages you. Only enter it in the official app or website when you started the action yourself.",
          ],
          remember: "Never share an OTP with another person.",
        },
        ta: {
          title: "OTP பற்றி தெரிந்துகொள்ளுங்கள்",
          body: [
            "OTP என்பது சில செயல்களை உறுதிப்படுத்தப் பயன்படும் ஒருமுறை கடவுச்சொல்.",
            "அழைப்பவர் அல்லது செய்தி அனுப்புபவரிடம் OTP-ஐச் சொல்ல வேண்டாம். நீங்களே தொடங்கிய செயலுக்காக அதிகாரப்பூர்வ செயலி அல்லது இணையதளத்தில் மட்டுமே உள்ளிடுங்கள்.",
          ],
          remember: "OTP-ஐ மற்றவர்களிடம் பகிர வேண்டாம்.",
        },
      },
      {
        en: {
          title: "Protect your email account",
          body: [
            "Your email account can be used to reset passwords for many other services.",
            "Use a strong, unique password and enable two-step verification if available.",
          ],
          remember: "Protect your email account carefully because it can unlock other accounts.",
        },
        ta: {
          title: "உங்கள் Email கணக்கைப் பாதுகாக்கவும்",
          body: [
            "பல இணைய சேவைகளின் கடவுச்சொற்களை மீட்டமைக்க உங்கள் Email கணக்கு பயன்படலாம்.",
            "வலுவான தனித்துவமான கடவுச்சொல்லைப் பயன்படுத்தி, வசதி இருந்தால் Two-step verification-ஐ இயக்குங்கள்.",
          ],
          remember: "மற்ற கணக்குகளையும் மீட்டெடுக்க உதவும் என்பதால் Email கணக்கைப் பாதுகாப்பாக வைத்திருங்கள்.",
        },
      },
    ],
    quiz: [
      {
        en: {
          q: "Which is a better password?",
          options: ["123456", "Your date of birth", "A long, unique passphrase"],
          why: "A long, unique passphrase is harder to guess.",
        },
        ta: {
          q: "இதில் எது சிறந்த கடவுச்சொல்?",
          options: ["123456", "உங்கள் பிறந்த தேதி", "நீளமான தனித்துவமான சொற்றொடர்"],
          why: "நீளமான தனித்துவமான கடவுச்சொல்லை யூகிப்பது கடினம்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "Should you use the same password for every account?",
          options: ["Yes", "No", "Only for banking"],
          why: "Different passwords reduce the risk to your other accounts.",
        },
        ta: {
          q: "எல்லா கணக்குகளுக்கும் ஒரே கடவுச்சொல்லைப் பயன்படுத்தலாமா?",
          options: ["ஆம்", "கூடாது", "வங்கிக் கணக்கிற்கு மட்டும்"],
          why: "வெவ்வேறு கடவுச்சொற்கள் மற்ற கணக்குகளின் ஆபத்தைக் குறைக்க உதவும்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "A caller asks for your ATM PIN. What should you do?",
          options: ["Share it", "Refuse and end the call", "Send it by message"],
          why: "Never share your ATM PIN with anyone.",
        },
        ta: {
          q: "அழைப்பவர் உங்கள் ATM PIN-ஐக் கேட்கிறார். என்ன செய்ய வேண்டும்?",
          options: ["பகிர வேண்டும்", "மறுத்து அழைப்பைத் துண்டிக்க வேண்டும்", "செய்தியாக அனுப்ப வேண்டும்"],
          why: "ATM PIN-ஐ யாரிடமும் பகிரக்கூடாது.",
        },
        answer: 1,
      },
      {
        en: {
          q: "When is it appropriate to enter an OTP?",
          options: [
            "When a stranger asks",
            "When you initiated the action on the official app",
            "Whenever someone calls",
          ],
          why: "Only enter an OTP for an action you started yourself on the official service.",
        },
        ta: {
          q: "எப்போது OTP-ஐ உள்ளிடுவது சரியானது?",
          options: [
            "தெரியாதவர் கேட்கும்போது",
            "அதிகாரப்பூர்வ செயலியில் நீங்களே தொடங்கிய செயலுக்காக",
            "யாராவது அழைக்கும்போது",
          ],
          why: "அதிகாரப்பூர்வ சேவையில் நீங்களே தொடங்கிய செயலுக்காக மட்டுமே OTP-ஐ உள்ளிடுங்கள்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "Why is your email account important?",
          options: [
            "It can help reset other account passwords",
            "It increases phone volume",
            "It replaces your SIM card",
          ],
          why: "Many services use email to help recover accounts.",
        },
        ta: {
          q: "உங்கள் Email கணக்கு ஏன் முக்கியமானது?",
          options: [
            "மற்ற கணக்குகளின் கடவுச்சொற்களை மீட்டெடுக்க உதவும்",
            "கைபேசி ஒலியை அதிகரிக்கும்",
            "SIM கார்டுக்குப் பதிலாக இருக்கும்",
          ],
          why: "பல சேவைகள் கணக்குகளை மீட்டெடுக்க Email-ஐப் பயன்படுத்துகின்றன.",
        },
        answer: 0,
      },
    ],
  },

  {
    id: "upi",
    icon: "💳",
    title: "Safe UPI Payments",
    summary: "Understand UPI payments and avoid payment scams.",
    badge: { name: "UPI Protector", icon: "💳" },
    lessons: [
      {
        en: {
          title: "Understand UPI",
          body: [
            "UPI lets you send and receive money directly between bank accounts using a supported payment app.",
            "Check the recipient name and amount carefully before approving a payment.",
          ],
          remember: "Always verify the recipient and amount before paying.",
        },
        ta: {
          title: "UPI பற்றி அறிந்துகொள்ளுங்கள்",
          body: [
            "UPI மூலம் ஆதரிக்கப்படும் பணப்பரிவர்த்தனை செயலியைப் பயன்படுத்தி வங்கிக் கணக்குகளுக்கு இடையே பணம் அனுப்பவும் பெறவும் முடியும்.",
            "பணம் செலுத்துவதற்கு முன் பெறுபவரின் பெயரையும் தொகையையும் கவனமாகச் சரிபார்க்கவும்.",
          ],
          remember: "பணம் அனுப்புவதற்கு முன் பெறுபவரையும் தொகையையும் சரிபாருங்கள்.",
        },
      },
      {
        en: {
          title: "Know when to enter your UPI PIN",
          body: [
            "Your UPI PIN is used to authorize a payment from your bank account.",
            "You do not need to enter your UPI PIN just to receive money. Never enter it because a stranger tells you to.",
          ],
          remember: "Entering your UPI PIN authorizes a payment. Do not enter it to receive money.",
        },
        ta: {
          title: "UPI PIN எப்போது தேவை?",
          body: [
            "உங்கள் வங்கிக் கணக்கிலிருந்து பணம் அனுப்புவதை உறுதிப்படுத்த UPI PIN பயன்படுகிறது.",
            "பணம் பெறுவதற்கு UPI PIN உள்ளிடத் தேவையில்லை. தெரியாதவர் சொல்வதால் PIN-ஐ உள்ளிட வேண்டாம்.",
          ],
          remember: "UPI PIN பணம் அனுப்புவதை உறுதிப்படுத்துகிறது. பணம் பெற PIN தேவையில்லை.",
        },
      },
      {
        en: {
          title: "Be careful with QR codes",
          body: [
            "A QR code can open a payment request or display payment details. Check what the app says before continuing.",
            "Scanning a QR code alone does not automatically send money. Entering your UPI PIN authorizes a payment.",
          ],
          remember: "Do not enter your UPI PIN unless you intend to make that payment.",
        },
        ta: {
          title: "QR Code-களில் கவனமாக இருங்கள்",
          body: [
            "QR Code பணம் செலுத்தும் கோரிக்கையைத் திறக்கலாம் அல்லது பணப்பரிவர்த்தனை விவரங்களைக் காட்டலாம். தொடர்வதற்கு முன் செயலியில் என்ன காட்டப்படுகிறது என்பதைச் சரிபாருங்கள்.",
            "QR Code-ஐ Scan செய்வதால் மட்டும் பணம் தானாக அனுப்பப்படாது. UPI PIN உள்ளிடும்போதுதான் பணம் செலுத்துவது உறுதிப்படுத்தப்படுகிறது.",
          ],
          remember: "நீங்கள் பணம் செலுத்த விரும்பினால் மட்டுமே UPI PIN-ஐ உள்ளிடுங்கள்.",
        },
      },
      {
        en: {
          title: "Check payment requests",
          body: [
            "A payment request asks you to pay money. Do not approve a request unless you know why you are paying.",
            "If someone says you must approve a request to receive a prize, refund or payment, stop and verify independently.",
          ],
          remember: "You do not need to approve a payment request to receive money.",
        },
        ta: {
          title: "பணம் செலுத்தும் கோரிக்கைகளைச் சரிபாருங்கள்",
          body: [
            "Payment Request என்பது உங்களிடம் பணம் செலுத்தச் சொல்லும் கோரிக்கை. ஏன் பணம் செலுத்துகிறீர்கள் என்பது தெரியாவிட்டால் அதை ஏற்க வேண்டாம்.",
            "பரிசு, Refund அல்லது பணம் பெற Payment Request-ஐ ஏற்க வேண்டும் என்று யாராவது சொன்னால் நிறுத்தி, தனியாகச் சரிபாருங்கள்.",
          ],
          remember: "பணம் பெறுவதற்கு Payment Request-ஐ ஏற்க வேண்டியதில்லை.",
        },
      },
      {
        en: {
          title: "What to do after a suspicious payment",
          body: [
            "If you notice an unauthorized transaction, contact your bank immediately using its official app, website or the number on your bank card.",
            "In India, report financial cyber fraud quickly by calling 1930 and using cybercrime.gov.in. Reporting quickly does not guarantee recovery, but it may help limit further loss.",
          ],
          remember: "Contact your bank immediately and report suspected cyber fraud on 1930.",
        },
        ta: {
          title: "சந்தேகமான பணப்பரிவர்த்தனை நடந்தால் என்ன செய்வது?",
          body: [
            "உங்கள் அனுமதியின்றி பணம் எடுத்திருப்பதைப் பார்த்தால், வங்கியின் அதிகாரப்பூர்வ செயலி, இணையதளம் அல்லது வங்கி அட்டையில் உள்ள எண்ணைப் பயன்படுத்தி உடனடியாக வங்கியைத் தொடர்புகொள்ளுங்கள்.",
            "இந்தியாவில் இணையவழி பண மோசடியை விரைவாக 1930 என்ற எண்ணில் அழைத்தும் cybercrime.gov.in தளத்திலும் புகாரளிக்கலாம். புகார் அளிப்பதால் பணம் நிச்சயமாகத் திரும்பக் கிடைக்கும் என்று உறுதி இல்லை; ஆனால் மேலும் இழப்பைத் தடுக்க உதவலாம்.",
          ],
          remember: "உடனடியாக வங்கியைத் தொடர்புகொண்டு 1930-ல் புகாரளியுங்கள்.",
        },
      },
    ],
    quiz: [
      {
        en: {
          q: "What should you check before sending money?",
          options: ["Recipient name and amount", "Phone wallpaper", "Battery percentage"],
          why: "Checking the recipient and amount helps prevent mistakes.",
        },
        ta: {
          q: "பணம் அனுப்புவதற்கு முன் எதைச் சரிபார்க்க வேண்டும்?",
          options: ["பெறுபவரின் பெயர் மற்றும் தொகை", "கைபேசியின் Wallpaper", "Battery அளவு"],
          why: "பெறுபவரையும் தொகையையும் சரிபார்ப்பது தவறுகளைத் தடுக்க உதவும்.",
        },
        answer: 0,
      },
      {
        en: {
          q: "Do you need a UPI PIN to receive money?",
          options: ["Yes, always", "No", "Only at night"],
          why: "You do not need to enter your UPI PIN to receive money.",
        },
        ta: {
          q: "பணம் பெற UPI PIN தேவையா?",
          options: ["ஆம், எப்போதும்", "இல்லை", "இரவில் மட்டும்"],
          why: "பணம் பெறுவதற்கு UPI PIN உள்ளிடத் தேவையில்லை.",
        },
        answer: 1,
      },
      {
        en: {
          q: "Does scanning a QR code alone automatically send money?",
          options: ["Yes", "No", "It always sends a fixed amount"],
          why: "Scanning alone does not authorize a payment. Check the details and never enter your PIN unless you intend to pay.",
        },
        ta: {
          q: "QR Code-ஐ Scan செய்தவுடன் பணம் தானாக அனுப்பப்படுமா?",
          options: ["ஆம்", "இல்லை", "எப்போதும் ஒரே தொகை அனுப்பப்படும்"],
          why: "Scan செய்வதால் மட்டும் பணம் அனுப்பப்படாது. விவரங்களைச் சரிபார்த்து, நீங்கள் பணம் செலுத்த விரும்பினால் மட்டுமே PIN உள்ளிடுங்கள்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "A stranger asks you to approve a payment request to receive a refund. What should you do?",
          options: ["Approve it immediately", "Share your PIN", "Stop and verify"],
          why: "A payment request asks you to pay. Verify the situation independently.",
        },
        ta: {
          q: "Refund பெற Payment Request-ஐ ஏற்க வேண்டும் என்று தெரியாதவர் சொல்கிறார். என்ன செய்ய வேண்டும்?",
          options: ["உடனே ஏற்க வேண்டும்", "PIN-ஐ பகிர வேண்டும்", "நிறுத்தி சரிபார்க்க வேண்டும்"],
          why: "Payment Request என்பது பணம் செலுத்தும் கோரிக்கை. அதைத் தனியாகச் சரிபாருங்கள்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "Which number can you call in India to report financial cyber fraud?",
          options: ["100", "1930", "108"],
          why: "Call 1930 quickly to report financial cyber fraud in India.",
        },
        ta: {
          q: "இந்தியாவில் இணையவழி பண மோசடியைப் புகாரளிக்க எந்த எண்ணை அழைக்கலாம்?",
          options: ["100", "1930", "108"],
          why: "இணையவழி பண மோசடியை விரைவாகப் புகாரளிக்க 1930-ஐ அழைக்கலாம்.",
        },
        answer: 1,
      },
    ],
  },

  {
    id: "scams",
    icon: "🚨",
    title: "Recognise Online Scams",
    summary: "Identify fake calls, messages and urgent threats.",
    badge: { name: "Scam Detective", icon: "🚨" },
    lessons: [
      {
        en: {
          title: "Recognise suspicious calls",
          body: [
            "Scammers may pretend to be bank staff, police officers, delivery agents or government officials.",
            "They may create fear or urgency and ask for money, OTPs, PINs or personal details. End the call and verify through an official contact method.",
          ],
          remember: "Do not trust a caller just because they claim to represent an organisation.",
        },
        ta: {
          title: "சந்தேகமான அழைப்புகளை அடையாளம் காணுங்கள்",
          body: [
            "மோசடி செய்பவர்கள் வங்கி ஊழியர், காவல்துறை அதிகாரி, Delivery ஊழியர் அல்லது அரசு அதிகாரி போல நடிக்கலாம்.",
            "அவர்கள் பயமுறுத்தி அல்லது அவசரப்படுத்தி பணம், OTP, PIN அல்லது தனிப்பட்ட விவரங்களைக் கேட்கலாம். அழைப்பைத் துண்டித்து அதிகாரப்பூர்வ வழியில் சரிபாருங்கள்.",
          ],
          remember: "ஒரு நிறுவனத்தின் பெயரைச் சொல்வதால் மட்டும் அழைப்பவரை நம்ப வேண்டாம்.",
        },
      },
      {
        en: {
          title: "Avoid phishing links",
          body: [
            "A phishing message may contain a fake link that looks like a bank, delivery or government website.",
            "Do not open unexpected links or enter passwords and banking details on pages reached through suspicious messages. Open the official app or type the known website address yourself.",
          ],
          remember: "Avoid unexpected links, especially those asking for personal or banking information.",
        },
        ta: {
          title: "Phishing இணைப்புகளைத் தவிர்க்கவும்",
          body: [
            "Phishing செய்தியில் வங்கி, Delivery அல்லது அரசு இணையதளம் போலத் தோன்றும் போலி இணைப்பு இருக்கலாம்.",
            "எதிர்பாராத இணைப்புகளைத் திறக்க வேண்டாம். சந்தேகமான செய்தி வழியாகச் சென்ற பக்கத்தில் கடவுச்சொல் அல்லது வங்கி விவரங்களை உள்ளிட வேண்டாம். அதிகாரப்பூர்வ செயலியைத் திறக்கவும் அல்லது தெரிந்த இணைய முகவரியை நீங்களே உள்ளிடுங்கள்.",
          ],
          remember: "தனிப்பட்ட அல்லது வங்கி விவரங்களைக் கேட்கும் எதிர்பாராத இணைப்புகளைத் தவிர்க்கவும்.",
        },
      },
      {
        en: {
          title: "Beware of digital arrest scams",
          body: [
            "Scammers may pretend to be police, CBI or other officials and claim that you are involved in a crime.",
            "They may keep you on a video call and demand money to avoid arrest. Do not transfer money. End the call and contact the relevant authority through an independently verified channel.",
          ],
          remember: "Do not transfer money because someone threatens you with a digital arrest.",
        },
        ta: {
          title: "Digital Arrest மோசடிகளில் கவனமாக இருங்கள்",
          body: [
            "மோசடி செய்பவர்கள் காவல்துறை, CBI அல்லது பிற அதிகாரிகள் போல நடித்து, நீங்கள் குற்றத்தில் ஈடுபட்டதாகக் கூறலாம்.",
            "கைது செய்வதாக மிரட்டி Video Call-ல் வைத்திருந்து பணம் கேட்கலாம். பணம் அனுப்ப வேண்டாம். அழைப்பைத் துண்டித்து, அதிகாரப்பூர்வ வழியில் தனியாகச் சரிபாருங்கள்.",
          ],
          remember: "Digital Arrest என்று மிரட்டி யாராவது பணம் கேட்டால் அனுப்ப வேண்டாம்.",
        },
      },
      {
        en: {
          title: "Check fake customer-care numbers",
          body: [
            "Scammers sometimes publish fake customer-care phone numbers online.",
            "Find the correct number on your bank card, passbook, official app or official website. Do not trust random search results or comments.",
          ],
          remember: "Use customer-care details from official sources only.",
        },
        ta: {
          title: "போலி Customer Care எண்களைத் தவிர்க்கவும்",
          body: [
            "மோசடி செய்பவர்கள் இணையத்தில் போலியான Customer Care தொலைபேசி எண்களைப் பகிரலாம்.",
            "சரியான எண்ணை வங்கி அட்டை, Passbook, அதிகாரப்பூர்வ செயலி அல்லது இணையதளத்தில் பாருங்கள். தெரியாத Search Result அல்லது Comments-ஐ நம்ப வேண்டாம்.",
          ],
          remember: "அதிகாரப்பூர்வ இடங்களில் உள்ள Customer Care விவரங்களை மட்டுமே பயன்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "What to do if you suspect a scam",
          body: [
            "Stop communicating with the suspected scammer. Do not send money, OTPs, PINs or documents.",
            "Save relevant messages and transaction details. If money was lost, contact your bank immediately and report it through 1930 or cybercrime.gov.in.",
          ],
          remember: "Stop, verify and report. Do not rush because of threats or promises.",
        },
        ta: {
          title: "மோசடி எனச் சந்தேகித்தால் என்ன செய்வது?",
          body: [
            "சந்தேகப்படும் நபருடன் தொடர்பை நிறுத்துங்கள். பணம், OTP, PIN அல்லது ஆவணங்களை அனுப்ப வேண்டாம்.",
            "செய்திகள் மற்றும் பரிவர்த்தனை விவரங்களைப் பாதுகாத்து வையுங்கள். பணம் இழந்திருந்தால் உடனடியாக வங்கியைத் தொடர்புகொண்டு 1930 அல்லது cybercrime.gov.in வழியாகப் புகாரளியுங்கள்.",
          ],
          remember: "நிறுத்துங்கள், சரிபாருங்கள், புகாரளியுங்கள். மிரட்டல் அல்லது ஆசை வார்த்தைகளால் அவசரப்பட வேண்டாம்.",
        },
      },
    ],
    quiz: [
      {
        en: {
          q: "A caller says they are from your bank and asks for your OTP. What should you do?",
          options: ["Share the OTP", "Refuse and end the call", "Send a screenshot"],
          why: "Never share OTPs with callers.",
        },
        ta: {
          q: "வங்கியிலிருந்து பேசுவதாகக் கூறி ஒருவர் OTP கேட்கிறார். என்ன செய்ய வேண்டும்?",
          options: ["OTP-ஐப் பகிர வேண்டும்", "மறுத்து அழைப்பைத் துண்டிக்க வேண்டும்", "Screenshot அனுப்ப வேண்டும்"],
          why: "அழைப்பவர்களிடம் OTP-ஐப் பகிர வேண்டாம்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "You receive an unexpected message asking you to update your bank account through a link. What should you do?",
          options: ["Open the link", "Forward it to everyone", "Use the official bank app to check"],
          why: "Use the official bank app or website instead of an unexpected link.",
        },
        ta: {
          q: "வங்கி கணக்கைப் புதுப்பிக்க இணைப்பைத் திறக்கச் சொல்லும் எதிர்பாராத செய்தி வருகிறது. என்ன செய்ய வேண்டும்?",
          options: [
            "இணைப்பைத் திறக்க வேண்டும்",
            "அனைவருக்கும் அனுப்ப வேண்டும்",
            "அதிகாரப்பூர்வ வங்கி செயலியில் சரிபார்க்க வேண்டும்",
          ],
          why: "எதிர்பாராத இணைப்பிற்குப் பதிலாக அதிகாரப்பூர்வ வங்கி செயலி அல்லது இணையதளத்தைப் பயன்படுத்துங்கள்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "Someone threatens you with a digital arrest and demands money. What should you do?",
          options: ["Transfer the money", "Borrow money and pay", "Do not pay; verify and report"],
          why: "Do not send money in response to digital-arrest threats.",
        },
        ta: {
          q: "Digital Arrest என்று மிரட்டி ஒருவர் பணம் கேட்கிறார். என்ன செய்ய வேண்டும்?",
          options: [
            "பணம் அனுப்ப வேண்டும்",
            "கடன் வாங்கி அனுப்ப வேண்டும்",
            "பணம் அனுப்பாமல் சரிபார்த்து புகாரளிக்க வேண்டும்",
          ],
          why: "Digital Arrest மிரட்டலுக்கு பயந்து பணம் அனுப்ப வேண்டாம்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "Where should you find your bank’s customer-care number?",
          options: ["A random online comment", "Your bank card or official website", "A stranger’s message"],
          why: "Use a number published by your bank through an official source.",
        },
        ta: {
          q: "வங்கியின் Customer Care எண்ணை எங்கிருந்து பெற வேண்டும்?",
          options: ["தெரியாத இணையக் கருத்து", "வங்கி அட்டை அல்லது அதிகாரப்பூர்வ இணையதளம்", "தெரியாதவரின் செய்தி"],
          why: "வங்கி வெளியிட்ட அதிகாரப்பூர்வ எண்ணைப் பயன்படுத்துங்கள்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "What should you do if you lose money to an online scam in India?",
          options: ["Wait for several weeks", "Contact your bank and report quickly on 1930", "Delete all evidence"],
          why: "Contact your bank immediately and report financial cyber fraud quickly.",
        },
        ta: {
          q: "இந்தியாவில் இணைய மோசடியால் பணத்தை இழந்தால் என்ன செய்ய வேண்டும்?",
          options: [
            "பல வாரங்கள் காத்திருக்க வேண்டும்",
            "வங்கியைத் தொடர்புகொண்டு விரைவாக 1930-ல் புகாரளிக்க வேண்டும்",
            "ஆதாரங்களை அழிக்க வேண்டும்",
          ],
          why: "உடனடியாக வங்கியைத் தொடர்புகொண்டு விரைவாக புகாரளியுங்கள்.",
        },
        answer: 1,
      },
    ],
  },

  {
    id: "whatsapp",
    icon: "💬",
    title: "WhatsApp Safety",
    summary: "Use WhatsApp carefully and protect yourself from common message scams.",
    badge: { name: "WhatsApp Wise", icon: "💬" },
    lessons: [
      {
        en: {
          title: "Check messages before trusting them",
          body: [
            "Messages can contain false news, fake offers or frightening claims.",
            "Do not forward a message just because it came from a friend or family group. Check whether a reliable source confirms it.",
          ],
          remember: "Pause and verify before forwarding information.",
        },
        ta: {
          title: "செய்திகளை நம்புவதற்கு முன் சரிபாருங்கள்",
          body: [
            "செய்திகளில் தவறான செய்திகள், போலி சலுகைகள் அல்லது பயமுறுத்தும் தகவல்கள் இருக்கலாம்.",
            "நண்பர் அல்லது குடும்பக் குழுவிலிருந்து வந்தது என்பதற்காக மட்டும் செய்தியை Forward செய்ய வேண்டாம். நம்பகமான ஆதாரம் உள்ளதா என்று சரிபாருங்கள்.",
          ],
          remember: "தகவலை Forward செய்வதற்கு முன் நிதானமாகச் சரிபாருங்கள்.",
        },
      },
      {
        en: {
          title: "Protect your verification code",
          body: [
            "WhatsApp may send a verification code when someone tries to register your number.",
            "Never share that code with anyone. A scammer may use it to take control of your WhatsApp account.",
          ],
          remember: "Never share your WhatsApp verification code.",
        },
        ta: {
          title: "WhatsApp Verification Code-ஐப் பாதுகாக்கவும்",
          body: [
            "உங்கள் எண்ணைப் பயன்படுத்தி WhatsApp-ஐப் பதிவு செய்ய முயன்றால் Verification Code வரலாம்.",
            "அந்தக் குறியீட்டை யாரிடமும் பகிர வேண்டாம். அதை வைத்து மோசடி செய்பவர் உங்கள் WhatsApp கணக்கைக் கைப்பற்றலாம்.",
          ],
          remember: "WhatsApp Verification Code-ஐ யாரிடமும் பகிர வேண்டாம்.",
        },
      },
      {
        en: {
          title: "Beware of family impersonation",
          body: [
            "A scammer may use a familiar name or photo and pretend to be your relative or friend.",
            "If someone urgently asks for money from a new number, call the person using the number you already know before sending anything.",
          ],
          remember: "Verify urgent money requests by calling a known number.",
        },
        ta: {
          title: "குடும்பத்தினர் போல நடிக்கும் மோசடியில் கவனம்",
          body: [
            "மோசடி செய்பவர் தெரிந்த பெயர் அல்லது புகைப்படத்தைப் பயன்படுத்தி உங்கள் உறவினர் அல்லது நண்பர் போல நடிக்கலாம்.",
            "புதிய எண்ணிலிருந்து அவசரமாகப் பணம் கேட்டால், பணம் அனுப்புவதற்கு முன் உங்களுக்குத் தெரிந்த பழைய எண்ணை அழைத்து உறுதிப்படுத்துங்கள்.",
          ],
          remember: "அவசரப் பணக் கோரிக்கையை ஏற்கும் முன் தெரிந்த எண்ணில் அழைத்து உறுதிப்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "Control group privacy",
          body: [
            "WhatsApp privacy settings let you control who can add you to groups and see some of your profile information.",
            "Choose settings that limit unwanted contact. Leave groups that share suspicious links or harmful content.",
          ],
          remember: "Review your privacy settings and limit unwanted group invitations.",
        },
        ta: {
          title: "Group Privacy-ஐக் கட்டுப்படுத்துங்கள்",
          body: [
            "WhatsApp Privacy Settings மூலம் யார் உங்களை Group-இல் சேர்க்கலாம், உங்கள் Profile தகவல்களை யார் பார்க்கலாம் என்பதைக் கட்டுப்படுத்தலாம்.",
            "தேவையற்ற தொடர்புகளைக் குறைக்கும் அமைப்புகளைத் தேர்ந்தெடுங்கள். சந்தேகமான இணைப்புகள் அல்லது தீங்கு விளைவிக்கும் தகவல்களைப் பகிரும் குழுக்களிலிருந்து வெளியேறுங்கள்.",
          ],
          remember: "Privacy Settings-ஐச் சரிபார்த்து தேவையற்ற Group அழைப்புகளைக் கட்டுப்படுத்துங்கள்.",
        },
      },
      {
        en: {
          title: "Block and report suspicious accounts",
          body: [
            "If an account sends threats, suspicious links or repeated unwanted messages, you can block it.",
            "You can also report the account to WhatsApp. Do not reply or share personal information with suspicious accounts.",
          ],
          remember: "Block and report suspicious accounts instead of engaging with them.",
        },
        ta: {
          title: "சந்தேகமான கணக்குகளை Block மற்றும் Report செய்யுங்கள்",
          body: [
            "ஒரு கணக்கு மிரட்டல், சந்தேகமான இணைப்புகள் அல்லது தொடர்ந்து தேவையற்ற செய்திகளை அனுப்பினால் அதை Block செய்யலாம்.",
            "அந்தக் கணக்கை WhatsApp-இல் Report செய்யவும் முடியும். சந்தேகமான கணக்குகளுக்குப் பதில் அனுப்பவோ தனிப்பட்ட தகவல்களைப் பகிரவோ வேண்டாம்.",
          ],
          remember: "சந்தேகமான கணக்குகளுடன் உரையாடுவதற்குப் பதிலாக Block மற்றும் Report செய்யுங்கள்.",
        },
      },
    ],
    quiz: [
      {
        en: {
          q: "A WhatsApp message contains frightening news. What should you do before forwarding it?",
          options: ["Forward immediately", "Verify it with a reliable source", "Add more people to the group"],
          why: "Check whether reliable sources confirm the information before sharing.",
        },
        ta: {
          q: "WhatsApp செய்தியில் பயமுறுத்தும் செய்தி உள்ளது. Forward செய்வதற்கு முன் என்ன செய்ய வேண்டும்?",
          options: [
            "உடனே Forward செய்ய வேண்டும்",
            "நம்பகமான ஆதாரத்தில் சரிபார்க்க வேண்டும்",
            "மேலும் பலரை Group-இல் சேர்க்க வேண்டும்",
          ],
          why: "தகவலைப் பகிர்வதற்கு முன் நம்பகமான ஆதாரத்தில் சரிபாருங்கள்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "Someone asks for your WhatsApp verification code. What should you do?",
          options: ["Share it", "Post it in a group", "Never share it"],
          why: "The code can be used to take control of your account.",
        },
        ta: {
          q: "ஒருவர் உங்கள் WhatsApp Verification Code-ஐக் கேட்கிறார். என்ன செய்ய வேண்டும்?",
          options: ["பகிர வேண்டும்", "Group-இல் அனுப்ப வேண்டும்", "ஒருபோதும் பகிரக்கூடாது"],
          why: "அந்தக் குறியீட்டைப் பயன்படுத்தி உங்கள் கணக்கைக் கைப்பற்றலாம்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "A person using a new number says they are your relative and urgently needs money. What should you do?",
          options: ["Send money immediately", "Call your relative’s known number to verify", "Share your bank details"],
          why: "Verify the request through a number you already know.",
        },
        ta: {
          q: "புதிய எண்ணிலிருந்து உங்கள் உறவினர் போல ஒருவர் அவசரமாகப் பணம் கேட்கிறார். என்ன செய்ய வேண்டும்?",
          options: [
            "உடனே பணம் அனுப்ப வேண்டும்",
            "உறவினரின் பழைய எண்ணை அழைத்து உறுதிப்படுத்த வேண்டும்",
            "வங்கி விவரங்களைப் பகிர வேண்டும்",
          ],
          why: "உங்களுக்குத் தெரிந்த எண்ணில் அழைத்து கோரிக்கையை உறுதிப்படுத்துங்கள்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "What can WhatsApp privacy settings help you control?",
          options: ["Who can add you to groups", "Your bank balance", "Your phone battery"],
          why: "Privacy settings help control some profile visibility and group-invitation options.",
        },
        ta: {
          q: "WhatsApp Privacy Settings மூலம் எதைக் கட்டுப்படுத்தலாம்?",
          options: ["யார் உங்களை Group-இல் சேர்க்கலாம்", "உங்கள் வங்கி இருப்பு", "கைபேசியின் Battery"],
          why: "Privacy Settings மூலம் Profile தகவல்கள் மற்றும் Group அழைப்புகளைக் கட்டுப்படுத்தலாம்.",
        },
        answer: 0,
      },
      {
        en: {
          q: "What should you do with a suspicious WhatsApp account?",
          options: ["Send your personal details", "Click its links", "Block and report it"],
          why: "Blocking and reporting helps protect you from unwanted contact.",
        },
        ta: {
          q: "சந்தேகமான WhatsApp கணக்கை என்ன செய்ய வேண்டும்?",
          options: [
            "தனிப்பட்ட விவரங்களை அனுப்ப வேண்டும்",
            "அதன் இணைப்புகளைத் திறக்க வேண்டும்",
            "Block செய்து Report செய்ய வேண்டும்",
          ],
          why: "Block மற்றும் Report செய்வது தேவையற்ற தொடர்பிலிருந்து பாதுகாக்க உதவும்.",
        },
        answer: 2,
      },
    ],
  },

  {
    id: "web",
    icon: "🌐",
    title: "Safe Internet Browsing",
    summary: "Browse websites carefully and protect your personal information.",
    badge: { name: "Web Explorer", icon: "🌐" },
    lessons: [
      {
        en: {
          title: "Check website addresses",
          body: [
            "Scammers create websites that look similar to genuine bank, shopping or government websites.",
            "Check the website address carefully. A padlock or HTTPS connection does not prove that a website is genuine.",
          ],
          remember: "Check the full website address before entering personal information.",
        },
        ta: {
          title: "இணையதள முகவரிகளைச் சரிபாருங்கள்",
          body: [
            "மோசடி செய்பவர்கள் உண்மையான வங்கி, Shopping அல்லது அரசு இணையதளங்களைப் போல போலி இணையதளங்களை உருவாக்கலாம்.",
            "இணையதள முகவரியை கவனமாகச் சரிபாருங்கள். Padlock அல்லது HTTPS இருப்பதால் மட்டும் அந்த இணையதளம் உண்மையானது என்று உறுதி செய்ய முடியாது.",
          ],
          remember: "தனிப்பட்ட தகவல்களை உள்ளிடுவதற்கு முன் முழு இணையதள முகவரியையும் சரிபாருங்கள்.",
        },
      },
      {
        en: {
          title: "Be careful with online offers",
          body: [
            "Very cheap prices, surprise prizes and urgent limited-time offers can be used to attract people to scams.",
            "Check the seller and website independently. Do not pay through unusual methods just because an offer is about to expire.",
          ],
          remember: "If an online offer seems too good to be true, verify it before paying.",
        },
        ta: {
          title: "இணைய சலுகைகளில் கவனமாக இருங்கள்",
          body: [
            "மிகக் குறைந்த விலை, எதிர்பாராத பரிசுகள் மற்றும் அவசர சலுகைகள் மூலம் மோசடி செய்பவர்கள் மக்களைக் கவரலாம்.",
            "விற்பனையாளரையும் இணையதளத்தையும் தனியாகச் சரிபாருங்கள். சலுகை முடிந்துவிடும் என்று கூறுவதால் மட்டும் விசித்திரமான முறையில் பணம் செலுத்த வேண்டாம்.",
          ],
          remember: "இணைய சலுகை நம்ப முடியாத அளவுக்கு சிறப்பாக இருந்தால், பணம் செலுத்துவதற்கு முன் சரிபாருங்கள்.",
        },
      },
      {
        en: {
          title: "Protect personal information",
          body: [
            "Do not share your Aadhaar number, bank details, passwords or identity documents with unknown websites or people.",
            "Only provide information when it is necessary and you have verified that the service is genuine.",
          ],
          remember: "Share personal information only when necessary with a verified service.",
        },
        ta: {
          title: "தனிப்பட்ட தகவல்களைப் பாதுகாக்கவும்",
          body: [
            "உங்கள் Aadhaar எண், வங்கி விவரங்கள், கடவுச்சொற்கள் அல்லது அடையாள ஆவணங்களைத் தெரியாத இணையதளங்கள் அல்லது நபர்களிடம் பகிர வேண்டாம்.",
            "தகவல் உண்மையிலேயே தேவைப்பட்டு, சேவை நம்பகமானது என்று உறுதிப்படுத்திய பிறகே வழங்குங்கள்.",
          ],
          remember: "தேவையானபோது நம்பகமான சேவைகளிடம் மட்டுமே தனிப்பட்ட தகவல்களைப் பகிருங்கள்.",
        },
      },
      {
        en: {
          title: "Download files carefully",
          body: [
            "Files from unknown websites or message senders may contain harmful software.",
            "Avoid opening unexpected attachments. Download apps and files only from sources you trust.",
          ],
          remember: "Do not open unexpected files from unknown senders.",
        },
        ta: {
          title: "கோப்புகளைப் பதிவிறக்கும்போது கவனம்",
          body: [
            "தெரியாத இணையதளங்கள் அல்லது செய்தி அனுப்புபவர்களிடமிருந்து வரும் கோப்புகளில் தீங்கு விளைவிக்கும் மென்பொருள் இருக்கலாம்.",
            "எதிர்பாராத இணைப்புக் கோப்புகளைத் திறக்க வேண்டாம். நம்பகமான இடங்களிலிருந்து மட்டுமே செயலிகள் மற்றும் கோப்புகளைப் பதிவிறக்குங்கள்.",
          ],
          remember: "தெரியாதவர்கள் அனுப்பும் எதிர்பாராத கோப்புகளைத் திறக்க வேண்டாம்.",
        },
      },
      {
        en: {
          title: "Sign out on shared devices",
          body: [
            "If you use a shared or public computer, do not save your password in its browser.",
            "Sign out of your accounts when you finish. Close the browser and avoid accessing sensitive accounts on devices you do not trust.",
          ],
          remember: "Always sign out when using a shared computer.",
        },
        ta: {
          title: "பொதுவான கணினியில் பயன்படுத்திய பின் Sign Out செய்யுங்கள்",
          body: [
            "மற்றவர்களுடன் பகிர்ந்து பயன்படுத்தும் அல்லது பொது கணினியில் உங்கள் கடவுச்சொல்லை Browser-இல் சேமிக்க வேண்டாம்.",
            "பயன்படுத்தி முடித்ததும் உங்கள் கணக்கிலிருந்து Sign Out செய்யுங்கள். நம்பகமற்ற கணினிகளில் முக்கியமான கணக்குகளைப் பயன்படுத்துவதைத் தவிர்க்கவும்.",
          ],
          remember: "பகிர்ந்து பயன்படுத்தும் கணினியில் வேலை முடிந்ததும் Sign Out செய்யுங்கள்.",
        },
      },
    ],
    quiz: [
      {
        en: {
          q: "Does HTTPS alone prove that a website is genuine?",
          options: ["Yes", "No", "Only on mobile phones"],
          why: "HTTPS protects the connection, but fake websites can also use HTTPS.",
        },
        ta: {
          q: "HTTPS இருப்பதால் மட்டும் இணையதளம் உண்மையானது என்று உறுதி செய்ய முடியுமா?",
          options: ["ஆம்", "இல்லை", "Mobile-இல் மட்டும்"],
          why: "HTTPS இணைப்பைப் பாதுகாக்கிறது. ஆனால் போலி இணையதளங்களிலும் HTTPS இருக்கலாம்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "You see an online offer that promises an expensive phone for a very low price. What should you do?",
          options: ["Pay immediately", "Verify the seller and website", "Share your OTP"],
          why: "Check whether the offer and seller are genuine before paying.",
        },
        ta: {
          q: "மிகக் குறைந்த விலையில் விலையுயர்ந்த கைபேசி கிடைக்கும் என்ற இணைய சலுகையைப் பார்க்கிறீர்கள். என்ன செய்ய வேண்டும்?",
          options: [
            "உடனே பணம் செலுத்த வேண்டும்",
            "விற்பனையாளரையும் இணையதளத்தையும் சரிபார்க்க வேண்டும்",
            "OTP-ஐப் பகிர வேண்டும்",
          ],
          why: "பணம் செலுத்துவதற்கு முன் சலுகையும் விற்பனையாளரும் உண்மையானவர்களா என்று சரிபாருங்கள்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "Should you share your Aadhaar and bank details with an unknown website?",
          options: ["Yes", "Only if it asks politely", "No"],
          why: "Only provide sensitive information to a verified service when necessary.",
        },
        ta: {
          q: "தெரியாத இணையதளத்துடன் Aadhaar மற்றும் வங்கி விவரங்களைப் பகிரலாமா?",
          options: ["ஆம்", "மரியாதையாகக் கேட்டால் மட்டும்", "கூடாது"],
          why: "தேவையானபோது நம்பகமான சேவைகளிடம் மட்டுமே முக்கியமான தகவல்களை வழங்குங்கள்.",
        },
        answer: 2,
      },
      {
        en: {
          q: "An unknown person sends you an unexpected file. What should you do?",
          options: ["Open it immediately", "Avoid opening it", "Forward it to your contacts"],
          why: "Unexpected files from unknown senders may be harmful.",
        },
        ta: {
          q: "தெரியாத ஒருவர் எதிர்பாராத கோப்பை அனுப்புகிறார். என்ன செய்ய வேண்டும்?",
          options: ["உடனே திறக்க வேண்டும்", "திறப்பதைத் தவிர்க்க வேண்டும்", "தொடர்பில் உள்ளவர்களுக்கு அனுப்ப வேண்டும்"],
          why: "தெரியாதவர்கள் அனுப்பும் எதிர்பாராத கோப்புகள் ஆபத்தானவையாக இருக்கலாம்.",
        },
        answer: 1,
      },
      {
        en: {
          q: "What should you do after using your account on a shared computer?",
          options: ["Leave it signed in", "Save your password", "Sign out"],
          why: "Signing out helps prevent the next person from accessing your account.",
        },
        ta: {
          q: "பகிர்ந்து பயன்படுத்தும் கணினியில் உங்கள் கணக்கைப் பயன்படுத்திய பிறகு என்ன செய்ய வேண்டும்?",
          options: [
            "அப்படியே Login நிலையில் விட வேண்டும்",
            "கடவுச்சொல்லைச் சேமிக்க வேண்டும்",
            "Sign Out செய்ய வேண்டும்",
          ],
          why: "Sign Out செய்வதால் அடுத்தவர் உங்கள் கணக்கைப் பயன்படுத்துவதைத் தடுக்க உதவும்.",
        },
        answer: 2,
      },
    ],
  },
]
