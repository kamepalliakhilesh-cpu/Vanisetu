import { useRef } from 'react'
import { BookOpen, ChevronDown, Globe, LockKeyhole, Play, RotateCw, Settings, Siren, Square } from 'lucide-react'
import { LANGUAGES, type LangCode } from '../data/languages'
import { UI_STRINGS } from '../data/uiStrings'
import { VaniSetuLogo } from './Icon'
import { hapticTap } from '../lib/haptics'

interface HeaderProps {
  demoRunning: boolean
  aiReady: boolean
  wisprReady: boolean
  flipped: boolean
  uiLang: LangCode
  onToggleFlip: () => void
  onSimulate: () => void
  onStopDemo: () => void
  onGuides: () => void
  onEmergency: () => void
  onSettings: () => void
  onSettingsTap: () => void
  onOpenUiLang: () => void
}

export function Header({
  demoRunning,
  aiReady,
  wisprReady,
  flipped,
  uiLang,
  onToggleFlip,
  onSimulate,
  onStopDemo,
  onGuides,
  onEmergency,
  onSettings,
  onSettingsTap,
  onOpenUiLang,
}: HeaderProps) {
  const statusText = wisprReady ? 'Wispr Flow' : aiReady ? 'AI Ready' : 'Guided only'
  const statusClass = wisprReady ? 'wispr' : aiReady ? 'ai' : 'offline'
  const ui = UI_STRINGS[uiLang]
  const currentUiLang = LANGUAGES[uiLang]
  const holdTimerRef = useRef<number | null>(null)
  const heldOpenRef = useRef(false)

  const clearHold = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
  }

  const startHold = () => {
    clearHold()
    heldOpenRef.current = false
    holdTimerRef.current = window.setTimeout(() => {
      heldOpenRef.current = true
      holdTimerRef.current = null
      void hapticTap('medium')
      onSettings()
    }, 780)
  }

  const endHold = () => {
    const didHold = heldOpenRef.current
    clearHold()
    if (!didHold) {
      void hapticTap('light')
      onSettingsTap()
    }
    heldOpenRef.current = false
  }

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="brand">
          <VaniSetuLogo size={34} />
          <div className="brand-copy">
            <span className="brand-name">VaniSetu</span>
            <span className="brand-hindi">वाणीसेतु</span>
          </div>
        </div>

        <button
          type="button"
          className="ui-lang-btn"
          onClick={() => {
            void hapticTap('light')
            onOpenUiLang()
          }}
          title={`${ui.changeUiLang}: ${currentUiLang.native} (${currentUiLang.name})`}
          aria-label={`Change app language — current ${currentUiLang.name}`}
        >
          <Globe size={13} aria-hidden="true" />
          <span className="ui-lang-btn-name">{currentUiLang.native}</span>
          <span className="ui-lang-btn-tag">{currentUiLang.tag}</span>
          <ChevronDown size={12} aria-hidden="true" />
        </button>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className={`mode-chip ${statusClass}`}
          onClick={onSettingsTap}
          title={
            wisprReady
              ? 'Wispr Flow cloud speech active'
              : aiReady
                ? 'Free-form AI translator active'
                : 'Guided phrases only — hold Settings 1s to add an AI key'
          }
        >
          <span className="mode-dot" />
          <span>{statusText}</span>
        </button>

        <button
          type="button"
          className={`header-btn simulate-btn ${demoRunning ? 'is-running' : ''}`}
          onClick={demoRunning ? onStopDemo : onSimulate}
          title={demoRunning ? 'Stop sample conversation' : 'Simulate Sample Conversation'}
          aria-label={demoRunning ? 'Stop — Stop sample conversation' : 'Demo — Simulate Sample Conversation'}
        >
          {demoRunning ? <Square size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          <span className="header-btn-label">{demoRunning ? ui.stopDemoLabel : ui.headerSample}</span>
        </button>

        <button
          type="button"
          className="header-btn guides-btn"
          onClick={onGuides}
          title="Open picture guides"
          aria-label="Guides — Open picture guides"
        >
          <BookOpen size={16} />
          <span className="header-btn-label">{ui.headerGuides}</span>
        </button>

        <button
          type="button"
          className={`header-btn icon-only-btn flip-btn ${flipped ? 'is-active' : ''}`}
          onClick={() => {
            void hapticTap('light')
            onToggleFlip()
          }}
          aria-pressed={flipped}
          aria-label="Flip the local area 180 degrees for face-to-face table conversation"
          title="Face-to-face table mode"
        >
          <RotateCw size={16} />
        </button>

        <button
          type="button"
          className="header-btn emergency-btn"
          onClick={onEmergency}
          title="Emergency mode — urgent help"
          aria-label="SOS — Open Emergency Mode"
        >
          <Siren size={16} />
          <span>SOS</span>
        </button>

        <button
          type="button"
          className="header-btn icon-only-btn settings-lock-btn"
          onPointerDown={(event) => {
            if (event.button !== 0 && event.pointerType === 'mouse') return
            startHold()
          }}
          onPointerUp={endHold}
          onPointerLeave={clearHold}
          onPointerCancel={clearHold}
          onClick={(event) => {
            if (event.detail === 0) onSettings()
          }}
          title="Caregiver Setup — hold 1 second to open Settings"
          aria-label="Open settings"
        >
          <Settings size={16} />
          <LockKeyhole size={9} className="settings-lock-dot" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
