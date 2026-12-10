import { ALL_LANGS, LOCAL_LANGS, type LangCode } from '../data/languages'
import type { ChatMessage } from './chat'
import type { ApiSettings } from './translate'

const SETTINGS_KEY = 'vanisetu.settings.v1'
const PREFS_KEY = 'vanisetu.prefs.v1'
const FEEDBACK_KEY = 'vanisetu.feedback.v1'
const MESSAGES_KEY = 'vanisetu.messages.v1'

const envStr = (value: string | undefined) => (typeof value === 'string' ? value.trim() : '')

export const DEFAULT_SETTINGS: ApiSettings = {
  apiKey: envStr(import.meta.env.VITE_LLM_API_KEY),
  baseUrl: envStr(import.meta.env.VITE_LLM_BASE_URL) || 'https://api.openai.com/v1',
  model: envStr(import.meta.env.VITE_LLM_MODEL) || 'gpt-4o-mini',
  speechKey: '',
  wisprKey: envStr(import.meta.env.VITE_WISPR_API_KEY),
}

export type ThemeMode = 'light' | 'dark'

export interface Prefs {
  workerLang: LangCode
  localLang: LangCode
  uiLang: LangCode
  flipped: boolean
  theme: ThemeMode
}

export const DEFAULT_PREFS: Prefs = {
  workerLang: 'bho',
  localLang: 'tam',
  uiLang: 'eng',
  flipped: false,
  theme: 'light',
}

export interface FeedbackCounts {
  up: number
  down: number
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be blocked in private mode; the app still works for this session.
  }
}

export function loadSettings(): ApiSettings {
  const stored = readJson<Partial<ApiSettings>>(SETTINGS_KEY)
  if (!stored) return DEFAULT_SETTINGS
  return {
    apiKey: typeof stored.apiKey === 'string' ? stored.apiKey : DEFAULT_SETTINGS.apiKey,
    baseUrl: typeof stored.baseUrl === 'string' && stored.baseUrl.trim() ? stored.baseUrl : DEFAULT_SETTINGS.baseUrl,
    model: typeof stored.model === 'string' && stored.model.trim() ? stored.model : DEFAULT_SETTINGS.model,
    speechKey: typeof stored.speechKey === 'string' ? stored.speechKey : '',
    wisprKey: typeof stored.wisprKey === 'string' ? stored.wisprKey : DEFAULT_SETTINGS.wisprKey,
  }
}

export function saveSettings(settings: ApiSettings): void {
  writeJson(SETTINGS_KEY, settings)
}

export function loadPrefs(): Prefs {
  const stored = readJson<Partial<Prefs>>(PREFS_KEY)
  if (!stored) return DEFAULT_PREFS
  const isLang = (code: unknown): code is LangCode =>
    typeof code === 'string' && ALL_LANGS.includes(code as LangCode)
  const workerLang = isLang(stored.workerLang) ? stored.workerLang : DEFAULT_PREFS.workerLang
  let localLang = isLang(stored.localLang) ? stored.localLang : DEFAULT_PREFS.localLang
  const uiLang = isLang(stored.uiLang) ? stored.uiLang : DEFAULT_PREFS.uiLang
  // A conversation needs two different languages; older builds could persist the
  // same code on both sides, which makes translation a silent no-op.
  if (localLang === workerLang) {
    localLang =
      LOCAL_LANGS.find((code) => code !== workerLang) ?? DEFAULT_PREFS.localLang
  }
  const theme: ThemeMode = stored.theme === 'dark' ? 'dark' : 'light'
  return { workerLang, localLang, uiLang, flipped: Boolean(stored.flipped), theme }
}

export function savePrefs(prefs: Prefs): void {
  writeJson(PREFS_KEY, prefs)
}

export function loadFeedback(): FeedbackCounts {
  const stored = readJson<Partial<FeedbackCounts>>(FEEDBACK_KEY)
  return {
    up: typeof stored?.up === 'number' ? stored.up : 0,
    down: typeof stored?.down === 'number' ? stored.down : 0,
  }
}

export function saveFeedback(counts: FeedbackCounts): void {
  writeJson(FEEDBACK_KEY, counts)
}

export function loadMessages(): ChatMessage[] {
  const stored = readJson<unknown>(MESSAGES_KEY)
  if (!Array.isArray(stored)) return []
  return stored
    .filter(
      (item): item is ChatMessage =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as ChatMessage).id === 'string' &&
        typeof (item as ChatMessage).translatedText === 'string' &&
        typeof (item as ChatMessage).sourceLang === 'string' &&
        typeof (item as ChatMessage).targetLang === 'string',
    )
    .slice(-50)
}

export function saveMessages(messages: ChatMessage[]): void {
  const persistent = messages
    .filter((message) => message.origin !== 'sample' && message.origin !== 'preview')
    .slice(-50)
  writeJson(MESSAGES_KEY, persistent)
}

export function clearMessages(): void {
  try {
    localStorage.removeItem(MESSAGES_KEY)
  } catch {
    // Ignore storage errors in private browsing mode.
  }
}
