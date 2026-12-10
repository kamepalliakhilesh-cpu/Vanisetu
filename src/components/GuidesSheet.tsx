import { useEffect, useRef, useState, type CSSProperties } from 'react'
import * as m from 'motion/react-m'
import { ArrowRight, BookOpen, HardHat, HeartPulse, IndianRupee, Volume2, X } from 'lucide-react'
import { GUIDE_SCENARIOS } from '../data/scenarios'
import { CATEGORY_META, type GuideCategory } from '../data/scenarioTypes'
import { LANGUAGES, type LangCode } from '../data/languages'
import { UI_STRINGS } from '../data/uiStrings'
import { BottomSheet } from './BottomSheet'
import { GuideIconView } from './Icon'
import { SPRING_TACTILE } from './MotionProvider'
import { hapticTap } from '../lib/haptics'
import { tts } from '../lib/tts'

interface GuidesSheetProps {
  open: boolean
  workerLang: LangCode
  localLang: LangCode
  uiLang: LangCode
  onClose: () => void
  onPick: (scenarioId: string) => void
}

const TABS: Array<{ key: GuideCategory; icon: typeof HardHat }> = [
  { key: 'work', icon: HardHat },
  { key: 'health', icon: HeartPulse },
  { key: 'pay', icon: IndianRupee },
]

export function GuidesSheet({ open, workerLang, localLang, uiLang, onClose, onPick }: GuidesSheetProps) {
  const [tab, setTab] = useState<GuideCategory>('work')
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const worker = LANGUAGES[workerLang]
  const local = LANGUAGES[localLang]

  useEffect(() => {
    if (!open) return
    setTab('work')
    const timer = window.setTimeout(() => closeRef.current?.focus(), 120)
    return () => window.clearTimeout(timer)
  }, [open])

  const guides = GUIDE_SCENARIOS.filter((scenario) => scenario.category === tab)
  const meta = CATEGORY_META[tab]
  const ui = UI_STRINGS[uiLang]

  return (
    <BottomSheet
      open={open}
      panelClassName="guides-panel"
      ariaLabelledBy="guides-title"
      onClose={onClose}
      header={
        <header className="sheet-head">
          <div className="sheet-title-wrap">
            <span className="sheet-title-icon" style={{ background: meta.bg, color: meta.color }}>
              <BookOpen size={20} />
            </span>
            <div>
              <h2 id="guides-title">Picture guides</h2>
              <p>
                Tap once to translate {worker.native} → <strong>{local.native}</strong> and speak aloud.
              </p>
            </div>
          </div>
          <button ref={closeRef} type="button" className="icon-btn close-btn" onClick={onClose} aria-label="Close guides">
            <X size={20} />
          </button>
        </header>
      }
    >
      <div className="guide-tabs" role="tablist" aria-label="Guide categories">
        {TABS.map(({ key, icon: Icon }) => {
          const count = GUIDE_SCENARIOS.filter((scenario) => scenario.category === key).length
          const active = tab === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              className={`guide-tab ${active ? 'is-active' : ''}`}
              onClick={() => {
                void hapticTap('light')
                setTab(key)
              }}
              style={active ? ({ '--tab-color': CATEGORY_META[key].color } as CSSProperties) : undefined}
            >
              {active && (
                <m.span
                  layoutId="guide-tab-indicator"
                  className="guide-tab-bg"
                  transition={SPRING_TACTILE}
                  aria-hidden="true"
                />
              )}
              <Icon size={17} />
              <span>{ui.tabs[key]}</span>
              <small>{count}</small>
            </button>
          )
        })}
      </div>

      <div className="guide-scroll">
        <div className="guide-intro">
          <span className="guide-intro-line" style={{ background: meta.color }} />
          <p>
            Tap any picture card. The phrase translates into simple <strong>{local.native}</strong> and plays aloud.
          </p>
          <span className="guide-target-pill">
            <Volume2 size={14} /> {local.native}
          </span>
        </div>

        <div className="guide-grid">
          {guides.map((scenario) => (
            <div key={scenario.id} className="guide-card">
              <m.button
                type="button"
                className="guide-card-main"
                onClick={() => {
                  tts.stop()
                  void hapticTap('medium')
                  onPick(scenario.id)
                }}
                aria-label={`Translate and speak: ${scenario.title}, into ${local.name}`}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
              >
                <span
                  className="guide-card-icon"
                  style={{ background: CATEGORY_META[scenario.category].bg, color: CATEGORY_META[scenario.category].color }}
                >
                  <GuideIconView name={scenario.icon} size={24} />
                </span>
                <span className="guide-card-copy">
                  <span className="guide-card-title" lang={worker.code}>
                    {scenario.phrases[workerLang].text}
                  </span>
                  <span className="guide-card-native">{scenario.title}</span>
                </span>
              </m.button>

              <div className="guide-card-footer">
                <button
                  type="button"
                  className="guide-preview-btn"
                  aria-label={`Hear in ${worker.name}: ${scenario.title}`}
                  title={ui.previewVoice}
                  onClick={() => {
                    void hapticTap('light')
                    void tts.speak(scenario.phrases[workerLang].text, workerLang)
                  }}
                >
                  <Volume2 size={13} />
                  <span>{worker.tag}</span>
                </button>
                <span className="guide-arrow">
                  {worker.tag} <ArrowRight size={11} /> {local.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="guide-footnote">
          {GUIDE_SCENARIOS.length} built-in situations · works completely offline
        </p>
      </div>
    </BottomSheet>
  )
}
