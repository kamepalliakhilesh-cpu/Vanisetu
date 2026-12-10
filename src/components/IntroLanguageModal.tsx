import { useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ArrowRight, Check, Globe, RotateCcw, Volume2, X } from 'lucide-react'
import { LANGUAGES, type LangCode } from '../data/languages'
import { UI_STRINGS } from '../data/uiStrings'
import { EASE_OUT, SPRING_GENTLE } from './MotionProvider'
import { hapticTap } from '../lib/haptics'
import { tts } from '../lib/tts'

interface IntroLanguageModalProps {
  open: boolean
  uiLang: LangCode
  onSelectLang: (lang: LangCode) => void
  onClose: () => void
  onReplayIntro: () => void
}

const DISPLAY_LANG_ORDER: LangCode[] = [
  'eng',
  'hin',
  'tel',
  'tam',
  'bho',
  'ben',
  'mar',
  'guj',
  'kan',
  'mal',
  'ori',
]

export function IntroLanguageModal({
  open,
  uiLang,
  onSelectLang,
  onClose,
  onReplayIntro,
}: IntroLanguageModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const active = LANGUAGES[uiLang]
  const ui = UI_STRINGS[uiLang]

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="overlay intro-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={ui.chooseLanguageTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose()
            }
          }}
        >
          <m.div
            className="intro-modal-card is-select"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={SPRING_GENTLE}
          >
            <div className="intro-picker-view">
              <header className="intro-picker-head">
                <div className="intro-picker-title-row">
                  <span className="intro-globe-badge" aria-hidden="true">
                    <Globe size={18} />
                  </span>
                  <div>
                    <h2 id="intro-lang-title">{ui.chooseLanguageTitle}</h2>
                    <p>{ui.chooseLanguageSub}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn close-btn"
                  aria-label="Close app language picker"
                  onClick={onClose}
                >
                  <X size={19} />
                </button>
              </header>

              <div className="intro-lang-grid" role="listbox" aria-label="App interface languages">
                {DISPLAY_LANG_ORDER.map((code, index) => {
                  const item = LANGUAGES[code]
                  const selected = code === uiLang
                  return (
                    <m.div
                      key={code}
                      className={`intro-lang-tile ${selected ? 'is-selected' : ''}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16, delay: Math.min(index * 0.018, 0.18), ease: EASE_OUT }}
                    >
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className="intro-lang-tile-main"
                        aria-label={`${item.name} — ${item.native}${selected ? ', selected' : ''}`}
                        onClick={() => {
                          void hapticTap('medium')
                          onSelectLang(code)
                        }}
                      >
                        <span className="intro-script-chip" aria-hidden="true">
                          {item.scriptChar}
                        </span>
                        <span className="intro-lang-labels">
                          <strong lang={code}>{item.native}</strong>
                          <small>{item.name}</small>
                        </span>
                        {selected && (
                          <span className="intro-check-badge" aria-hidden="true">
                            <Check size={13} strokeWidth={2.8} />
                          </span>
                        )}
                      </button>
                      <button
                        type="button"
                        className="intro-tile-speak"
                        aria-label={`Hear ${item.name} greeting`}
                        title={`Listen: ${item.native}`}
                        onClick={() => {
                          void hapticTap('light')
                          void tts.speak(UI_STRINGS[code].emptyHeadline, code)
                        }}
                      >
                        <Volume2 size={13} />
                      </button>
                    </m.div>
                  )
                })}
              </div>

              <footer className="intro-picker-foot">
                <button
                  type="button"
                  className="intro-replay-btn"
                  onClick={() => {
                    void hapticTap('light')
                    onReplayIntro()
                  }}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>{ui.replayIntro}</span>
                </button>
                <button
                  type="button"
                  className="intro-continue-btn"
                  onClick={() => {
                    void hapticTap('light')
                    onClose()
                  }}
                >
                  <span>
                    {ui.continueBtn} · {active.native}
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </footer>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
