import type { LangCode } from './languages'
import type { GuideCategory } from './scenarioTypes'

export interface QuickReplyOption {
  scenarioId: string
  shortLabel: string
}

const NATIVE_SHORT_LABELS: Record<string, Record<LangCode, string>> = {
  'reply-yes-approved': {
    bho: 'अभी इंतजाम होई',
    hin: 'अभी इंतजाम करता हूँ',
    ori: 'ଏବେ ବ୍ୟବସ୍ଥା କରୁଛି',
    ben: 'এখনই ব্যবস্থা করছি',
    tam: 'இப்போ ஏற்பாடு பண்றேன்',
    tel: 'ఇప్పుడే ఏర్పాటు చేస్తాను',
    kan: 'ಈಗಲೇ ವ್ಯವಸ್ಥೆ ಮಾಡ್ತೀನಿ',
    mal: 'ഇപ്പോൾ ഏർപ്പാട് ചെയ്യാം',
    mar: 'आत्ताच सोय करतो',
    guj: 'હમણાં જ વ્યવસ્થા કરું છું',
    eng: 'Arranging now',
  },
  'reply-wait-five': {
    bho: '5 मिनट रुकीं',
    hin: '5 मिनट रुकिए',
    ori: '5 ମିନିଟ୍ ଅପେକ୍ଷା କରନ୍ତୁ',
    ben: '5 মিনিট দাঁড়ান',
    tam: '5 நிமிஷம் இருங்க',
    tel: '5 నిమిషాలు ఆగండి',
    kan: '5 ನಿಮಿಷ ಇರಿ',
    mal: '5 മിനിറ്റ് നിൽക്കൂ',
    mar: '5 मिनिटं थांबा',
    guj: '5 મિનિટ રોકાઓ',
    eng: 'Wait 5 mins',
  },
  'scaffold-fixed': {
    bho: 'नया पटरा लगवावत बानी',
    hin: 'नया पटरा लगवा रहा हूँ',
    ori: 'ନୂଆ ପଟା ଲଗାଉଛି',
    ben: 'নতুন পাটা লাগাচ্ছি',
    tam: 'புது பலகை போடுறேன்',
    tel: 'కొత్త పలక వేస్తున్నాను',
    kan: 'ಹೊಸ ಹಲಗೆ ಹಾಕಿಸ್ತೀನಿ',
    mal: 'പുതിയ പലക ഇടാം',
    mar: 'नवीन फळा लावतो',
    guj: 'નવું પાટિયું લગાવું છું',
    eng: 'Fixing plank now',
  },
  'reply-show-where': {
    bho: 'चल के देखाईं',
    hin: 'चलकर दिखाइए',
    ori: 'ଚାଲନ୍ତୁ ଦେଖାନ୍ତୁ',
    ben: 'চলুন দেখান',
    tam: 'வாங்க காட்டுங்க',
    tel: 'రండి చూపించండి',
    kan: 'ಬನ್ನಿ ತೋರಿಸಿ',
    mal: 'വരൂ കാണിക്കൂ',
    mar: 'चला दाखवा',
    guj: 'ચાલો બતાવો',
    eng: 'Show me where',
  },
  'reply-go-office': {
    bho: 'ऑफिस आ जाईं',
    hin: 'दफ्तर आइए',
    ori: 'ଅଫିସକୁ ଆସନ୍ତୁ',
    ben: 'অফিসে আসুন',
    tam: 'ஆபீஸ்க்கு வாங்க',
    tel: 'ఆఫీసుకు రండి',
    kan: 'ಆಫೀಸ್‌ಗೆ ಬನ್ನಿ',
    mal: 'ഓഫീസിലേക്ക് വരൂ',
    mar: 'ऑफिसमध्ये या',
    guj: 'ઓફિસમાં આવો',
    eng: 'Come to office',
  },
  'pay-confirmed': {
    bho: 'दिहाड़ी पक्का बा',
    hin: 'दिहाड़ी पक्की है',
    ori: 'ଦିହାଡ଼ି ପକ୍କା ଅଛି',
    ben: 'দিহাড়ি পাকা আছে',
    tam: 'கூலி சரி, உறுதி',
    tel: 'కూలి ఖచ్చితంగా ఉంది',
    kan: 'ಕೂಲಿ ಖಚಿತವಾಗಿದೆ',
    mal: 'കൂലി ഉറപ്പാണ്',
    mar: 'मजुरी पक्की आहे',
    guj: 'મજૂરી પાકી છે',
    eng: 'Wage confirmed',
  },
  'pay-will-transfer': {
    bho: 'आज साँझ भेज देब',
    hin: 'आज शाम भेज दूँगा',
    ori: 'ଆଜି ସନ୍ଧ୍ୟାରେ ପଠାଇବି',
    ben: 'আজ সন্ধ্যায় পাঠাব',
    tam: 'இன்னைக்கு சாயங்காலம் அனுப்புறேன்',
    tel: 'ఈరోజు సాయంత్రం పంపిస్తాను',
    kan: 'ಇವತ್ತು ಸಂಜೆ ಕಳಿಸ್ತೀನಿ',
    mal: 'ഇന്ന് വൈകിട്ട് അയക്കാം',
    mar: 'आज संध्याकाळी पाठवतो',
    guj: 'આજે સાંજે મોકલી દઉં',
    eng: 'Sending today',
  },
  'dosage-advice': {
    bho: 'सुबह-रात खाना बाद',
    hin: 'सुबह-रात खाने के बाद',
    ori: 'ସକାଳ-ରାତି ଖାଇବା ପରେ',
    ben: 'সকাল-রাত খাওয়ার পরে',
    tam: 'காலை-இரவு சாப்பிட்ட பின்',
    tel: 'ఉదయం-రాత్రి భోజనం తర్వాత',
    kan: 'ಬೆಳಗ್ಗೆ-ರಾತ್ರಿ ಊಟದ ನಂತರ',
    mal: 'രാവിലെ-രാത്രി ഭക്ഷണശേഷം',
    mar: 'सकाळी-रात्री जेवणानंतर',
    guj: 'સવાર-રાત જમ્યા પછી',
    eng: 'Morning & night after food',
  },
  'dosage-empty-stomach': {
    bho: 'खाली पेट ना खाईं',
    hin: 'खाली पेट न लें',
    ori: 'ଖାଲି ପେଟରେ ନୁହେଁ',
    ben: 'খালি পেটে নয়',
    tam: 'வெறும் வயித்துல வேணாம்',
    tel: 'ఖాళీ కడుపుతో వద్దు',
    kan: 'ಖಾಲಿ ಹೊಟ್ಟೆಗೆ ಬೇಡ',
    mal: 'വെറും വയറ്റിൽ അരുത്',
    mar: 'उपाशीपोटी नको',
    guj: 'ખાલી પેટે નહીં',
    eng: 'Not empty stomach',
  },
  thanks: {
    bho: 'ठीक बा, धन्यवाद',
    hin: 'ठीक है, धन्यवाद',
    ori: 'ଠିକ ଅଛି, ଧନ୍ୟବାଦ',
    ben: 'ঠিক আছে, ধন্যবাদ',
    tam: 'சரி, நன்றி',
    tel: 'సరే, ధన్యవాదాలు',
    kan: 'ಸರಿ, ಧನ್ಯವಾದ',
    mal: 'ശരി, നന്ദി',
    mar: 'ठीक आहे, धन्यवाद',
    guj: 'ઠીક છે, આભાર',
    eng: 'Okay, thank you',
  },
}

const BY_SCENARIO: Record<string, QuickReplyOption[]> = {
  'helmet-needed': [
    { scenarioId: 'reply-yes-approved', shortLabel: 'Will arrange now' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  ],
  'scaffold-loose': [
    { scenarioId: 'scaffold-fixed', shortLabel: 'Fixing plank now' },
    { scenarioId: 'reply-show-where', shortLabel: 'Show me where' },
  ],
  'live-wire': [
    { scenarioId: 'reply-wait-five', shortLabel: 'Coming now' },
    { scenarioId: 'reply-show-where', shortLabel: 'Show me where' },
  ],
  'machine-broken': [
    { scenarioId: 'reply-show-where', shortLabel: 'Show me where' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  ],
  'gloves-shoes': [
    { scenarioId: 'reply-yes-approved', shortLabel: 'Will arrange now' },
    { scenarioId: 'reply-go-office', shortLabel: 'Come to office' },
  ],
  'harness-height': [
    { scenarioId: 'reply-yes-approved', shortLabel: 'Will arrange now' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  ],
  'daily-wage-confirm': [
    { scenarioId: 'pay-confirmed', shortLabel: 'Wage confirmed' },
    { scenarioId: 'pay-will-transfer', shortLabel: 'Sending today' },
  ],
  'pay-overtime-check': [
    { scenarioId: 'pay-confirmed', shortLabel: 'Confirm wage + OT' },
    { scenarioId: 'pay-will-transfer', shortLabel: 'Sending today' },
  ],
  'advance-request': [
    { scenarioId: 'pay-will-transfer', shortLabel: 'Sending today' },
    { scenarioId: 'reply-go-office', shortLabel: 'Come to office' },
  ],
  'pay-not-received': [
    { scenarioId: 'pay-will-transfer', shortLabel: 'Sending today' },
    { scenarioId: 'reply-go-office', shortLabel: 'Check at office' },
  ],
  'deduction-why': [
    { scenarioId: 'reply-go-office', shortLabel: 'Check at office' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  ],
  'leave-request': [
    { scenarioId: 'reply-yes-approved', shortLabel: 'Approved' },
    { scenarioId: 'reply-go-office', shortLabel: 'Come to office' },
  ],
  fever: [
    { scenarioId: 'dosage-advice', shortLabel: 'Morning & night' },
    { scenarioId: 'dosage-empty-stomach', shortLabel: 'Not empty stomach' },
  ],
  'medicine-dose': [
    { scenarioId: 'dosage-advice', shortLabel: 'Morning & night' },
    { scenarioId: 'dosage-empty-stomach', shortLabel: 'Not empty stomach' },
  ],
  'stomach-pain': [
    { scenarioId: 'dosage-empty-stomach', shortLabel: 'Not empty stomach' },
    { scenarioId: 'dosage-advice', shortLabel: 'Morning & night' },
  ],
  'stomach-vomit': [
    { scenarioId: 'dosage-empty-stomach', shortLabel: 'Drink water · food first' },
    { scenarioId: 'dosage-advice', shortLabel: 'Morning & night' },
  ],
  'medicine-side-effects': [
    { scenarioId: 'dosage-empty-stomach', shortLabel: 'Not empty stomach' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  ],
}

const BY_CATEGORY: Record<GuideCategory, QuickReplyOption[]> = {
  work: [
    { scenarioId: 'reply-yes-approved', shortLabel: 'Will arrange now' },
    { scenarioId: 'reply-show-where', shortLabel: 'Show me where' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  ],
  health: [
    { scenarioId: 'dosage-advice', shortLabel: 'Morning & night' },
    { scenarioId: 'dosage-empty-stomach', shortLabel: 'Not empty stomach' },
    { scenarioId: 'reply-wait-five', shortLabel: 'Coming now' },
  ],
  pay: [
    { scenarioId: 'pay-will-transfer', shortLabel: 'Sending today' },
    { scenarioId: 'reply-go-office', shortLabel: 'Check at office' },
    { scenarioId: 'reply-yes-approved', shortLabel: 'Approved' },
  ],
}

const DEFAULT_REPLIES: QuickReplyOption[] = [
  { scenarioId: 'reply-yes-approved', shortLabel: 'Yes, understood' },
  { scenarioId: 'reply-wait-five', shortLabel: 'Wait 5 mins' },
  { scenarioId: 'thanks', shortLabel: 'Thank you' },
]

export function getQuickReplies(scenarioId?: string, category?: GuideCategory): QuickReplyOption[] {
  if (scenarioId && BY_SCENARIO[scenarioId]) return BY_SCENARIO[scenarioId]
  if (category && BY_CATEGORY[category]) return BY_CATEGORY[category]
  return DEFAULT_REPLIES
}

export function getLocalizedReplyLabel(scenarioId: string, lang: LangCode): string | null {
  return NATIVE_SHORT_LABELS[scenarioId]?.[lang] ?? null
}
