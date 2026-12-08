import type { LangCode } from './languages'

export interface SampleTurn {
  scenarioId: string
  from: LangCode
  to: LangCode
}

export interface SampleConversation {
  id: string
  title: string
  subtitle: string
  description: string
  workerLangs: string
  localLang: LangCode
  accent: 'orange' | 'teal'
  turns: SampleTurn[]
}

export interface WisprDemoBeat {
  title: string
  rawHeard: string
  cleanedTranscript: string
  sourceLang: LangCode
  targetLang: LangCode
  detectedTerms: string[]
  durationMs: number
}

export const WISPR_DEMO_BEAT: WisprDemoBeat = {
  title: '15s Wispr Hero Beat — Messy Hinglish → Tamil',
  rawHeard: 'अरे भाई, uhh, matlab aaj ki dihadi, umm, 750 rupaye aur do ghante overtime UPI pe bhejna, theek hai?',
  cleanedTranscript: 'आज की दिहाड़ी 750 रुपये और 2 घंटे ओवरटाइम UPI में भेज दो',
  sourceLang: 'bho',
  targetLang: 'tam',
  detectedTerms: ['dihadi', 'overtime', 'UPI'],
  durationMs: 420,
}

export const SAMPLE_CONVERSATIONS: SampleConversation[] = [
  {
    id: 'team-leader',
    title: 'Scaffold safety & daily pay',
    subtitle: 'Bhojpuri worker ↔ Tamil team leader',
    description: 'Check a loose scaffold plank, then confirm today\'s dihadi and two hours of overtime.',
    workerLangs: 'Bhojpuri',
    localLang: 'tam',
    accent: 'orange',
    turns: [
      { scenarioId: 'scaffold-loose', from: 'bho', to: 'tam' },
      { scenarioId: 'scaffold-fixed', from: 'tam', to: 'bho' },
      { scenarioId: 'pay-overtime-check', from: 'bho', to: 'tam' },
      { scenarioId: 'pay-confirmed', from: 'tam', to: 'bho' },
      { scenarioId: 'pay-notify', from: 'bho', to: 'tam' },
      { scenarioId: 'pay-will-transfer', from: 'tam', to: 'bho' },
    ],
  },
  {
    id: 'pharmacist',
    title: 'Fever, stomach ache & dosage',
    subtitle: 'Hindi / Odia worker ↔ Kannada pharmacist',
    description: 'Explain fever and stomach ache, then understand morning and night tablet dosage in easy Kannada.',
    workerLangs: 'Hindi + Odia',
    localLang: 'kan',
    accent: 'teal',
    turns: [
      { scenarioId: 'fever', from: 'hin', to: 'kan' },
      { scenarioId: 'stomach-vomit', from: 'ori', to: 'kan' },
      { scenarioId: 'dosage-advice', from: 'kan', to: 'hin' },
      { scenarioId: 'medicine-side-effects', from: 'hin', to: 'kan' },
      { scenarioId: 'dosage-empty-stomach', from: 'kan', to: 'hin' },
      { scenarioId: 'thanks', from: 'hin', to: 'kan' },
    ],
  },
]
