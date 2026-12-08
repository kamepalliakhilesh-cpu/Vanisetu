import { useEffect, useRef } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ArrowRight, AudioLines, Volume2, X } from 'lucide-react'
import { LANGUAGES } from '../data/languages'
import type { ChatMessage } from '../lib/chat'
import { EASE_OUT, SPRING_TACTILE } from './MotionProvider'

interface BillboardModalProps {
  message: ChatMessage | null
  speaking: boolean
  onClose: () => void
  onReplay: (message: ChatMessage) => void
}

/**
 * Full-screen high-contrast placard for loud job sites or crowded clinic
 * counters where spoken TTS may be drowned out by background noise.
 */
export function BillboardModal({ message, speaking, onClose, onReplay }: BillboardModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!message) return
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
    }
  }, [message])

  const source = message ? LANGUAGES[message.sourceLang] : null
  const target = message ? LANGUAGES[message.targetLang] : null

  return (
    <AnimatePresence>
      {message && source && target && (
        <m.div
          className="overlay billboard-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="billboard-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onMouseDown={onClose}
        >
          <m.section
            className={`billboard-card card-${message.side}`}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <header className="billboard-head">
              <div className="billboard-route" id="billboard-title">
                <span>{source.native}</span>
                <ArrowRight size={14} aria-hidden="true" />
                <span className="billboard-target-name">
                  {target.native} · {target.name}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="icon-btn close-btn"
                onClick={onClose}
                aria-label="Close large card"
              >
                <X size={20} />
              </button>
            </header>

            <div className="billboard-body">
              <p className="billboard-translation" lang={target.code}>
                {message.translatedText}
              </p>

              {message.phonetic && (
                <p className="billboard-phonetic">
                  <span>Say it</span>
                  <strong>{message.phonetic}</strong>
                </p>
              )}

              <div className="billboard-source">
                <small>{source.native}</small>
                <p lang={source.code}>{message.sourceText}</p>
              </div>
            </div>

            <footer className="billboard-foot">
              <m.button
                type="button"
                className={`billboard-speak-btn ${speaking ? 'is-speaking' : ''}`}
                onClick={() => onReplay(message)}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
              >
                {speaking ? <AudioLines size={19} /> : <Volume2 size={19} />}
                <span>{speaking ? 'Speaking…' : 'Replay Audio'}</span>
              </m.button>
              <button type="button" className="billboard-done-btn" onClick={onClose}>
                Done
              </button>
            </footer>
          </m.section>
        </m.div>
      )}
    </AnimatePresence>
  )
}
