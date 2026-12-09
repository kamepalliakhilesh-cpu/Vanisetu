import type { LangCode, Side } from '../data/languages'
import type { GuideCategory, GuideIcon } from '../data/scenarioTypes'

export type MessageOrigin = 'voice' | 'guide' | 'sample' | 'text' | 'reply' | 'preview'

export type SpeechEngine = 'wispr' | 'whisper' | 'device'

export interface FieldEntities {
  amountInr?: number
  overtimeHours?: number
  leaveDays?: number
  category?: GuideCategory
  topic?: string
  urgency?: 'urgent' | 'normal'
}

export interface ChatMessage {
  id: string
  side: Side
  sourceLang: LangCode
  targetLang: LangCode
  sourceText: string
  translatedText: string
  phonetic: string
  confidence: number
  engine: 'offline' | 'ai'
  speechEngine?: SpeechEngine
  origin: MessageOrigin
  matchedScenarioId?: string
  durationMs?: number
  detectedTerms?: string[]
  rawTranscript?: string
  entities?: FieldEntities
  title?: string
  category?: GuideCategory
  icon?: GuideIcon
  createdAt: number
  feedback?: 'up' | 'down'
  needsConfirmation?: boolean
  entityWarning?: string
  suggestedScenarioIds?: string[]
  noMatch?: boolean
  apiError?: string
}
