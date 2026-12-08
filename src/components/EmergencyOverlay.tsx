import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Ambulance, AudioLines, PhoneCall, Siren, TriangleAlert, Volume2, X } from 'lucide-react'
import {
  EMERGENCY_PHONETIC,
  EMERGENCY_PHRASES,
  LANGUAGES,
  LOCAL_LANGS,
  type LangCode,
} from '../data/languages'
import { playAlarm, stopAlarm, vibrate } from '../lib/audio'
import { hapticNotify, hapticTap } from '../lib/haptics'
import { tts } from '../lib/tts'
import { EASE_OUT, SPRING_TACTILE } from './MotionProvider'

interface EmergencyOverlayProps {
  open: boolean
  workerLang: LangCode
  localLang: LangCode
  onClose: () => void
  onLangChange: (lang: LangCode) => void
}

const ENGLISH_MESSAGE = 'Emergency: a worker needs urgent medical or safety help.'

export function EmergencyOverlay({ open, workerLang, localLang, onClose, onLangChange }: EmergencyOverlayProps) {
  const [speaking, setSpeaking] = useState(false)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const localLangRef = useRef(localLang)
  const onCloseRef = useRef(onClose)
  localLangRef.current = localLang
  onCloseRef.current = onClose
  const local = LANGUAGES[localLang]
  const worker = LANGUAGES[workerLang]

  const speakNow = (lang: LangCode) => {
    tts.stop()
    setSpeaking(true)
    void tts.speak(EMERGENCY_PHRASES[lang], lang, {
      rate: 1.04,
      pitch: 1.03,
      volume: 1,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    })
  }

  useEffect(() => {
    if (!open) {
      stopAlarm()
      tts.stop()
      setSpeaking(false)
      return
    }
    void hapticNotify('error')
    vibrate([120, 80, 120, 80, 220])
    playAlarm()
    const timer = window.setTimeout(() => speakNow(localLangRef.current), 1900)
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 100)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        stopAlarm()
        tts.stop()
        onCloseRef.current()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
      stopAlarm()
      tts.stop()
    }
  }, [open])

  const chooseLanguage = (lang: LangCode) => {
    void hapticTap('light')
    onLangChange(lang)
    speakNow(lang)
  }

  const close = () => {
    stopAlarm()
    tts.stop()
    setSpeaking(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="emergency-screen"
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-title"
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <header className="emergency-head">
            <span className="sos-badge">
              <Siren size={18} />
              SOS
            </span>
            <span className="emergency-head-title">Emergency mode · आपातकाल</span>
            <button ref={closeRef} type="button" className="emergency-close" onClick={close} aria-label="Close emergency mode">
              <X size={22} />
            </button>
          </header>

          <main className="emergency-main">
            <div className="emergency-alert">
              <span className="emergency-alert-icon">
                <TriangleAlert size={26} />
              </span>
              <div>
                <h1 id="emergency-title">Emergency</h1>
                <p>A worker needs urgent medical or safety help.</p>
              </div>
              <span className={`emergency-speaking ${speaking ? 'on' : ''}`} role="status">
                <AudioLines size={15} />
                {speaking ? 'Speaking' : 'Sound on'}
              </span>
            </div>

            <div className="emergency-message-card">
              <span className="emergency-message-label">English</span>
              <p>{ENGLISH_MESSAGE}</p>
            </div>

            <div className="emergency-message-card is-local" lang={local.code}>
              <span className="emergency-message-label">
                {local.native} · {local.name}
              </span>
              <p>{EMERGENCY_PHRASES[localLang]}</p>
              <small>{EMERGENCY_PHONETIC[localLang]}</small>
            </div>

            <div className="emergency-worker-line" lang={worker.code}>
              <span>{worker.native} · worker language</span>
              <p>{EMERGENCY_PHRASES[workerLang]}</p>
            </div>

            <div className="emergency-dials">
              <m.a
                className="dial-btn ambulance"
                href="tel:108"
                onClick={() => {
                  stopAlarm()
                  tts.stop()
                }}
                aria-label="Call 108 ambulance"
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
              >
                <span className="dial-icon">
                  <Ambulance size={26} />
                </span>
                <span className="dial-copy">
                  <strong>108</strong>
                  <small>Ambulance</small>
                </span>
                <PhoneCall size={20} className="dial-call" />
              </m.a>
              <m.a
                className="dial-btn all-emergency"
                href="tel:112"
                onClick={() => {
                  stopAlarm()
                  tts.stop()
                }}
                aria-label="Call 112 national emergency number"
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
              >
                <span className="dial-icon">
                  <Siren size={26} />
                </span>
                <span className="dial-copy">
                  <strong>112</strong>
                  <small>Emergency</small>
                </span>
                <PhoneCall size={20} className="dial-call" />
              </m.a>
            </div>

            <div className="emergency-controls">
              <button type="button" className="speak-again-btn" onClick={() => speakNow(localLang)}>
                <Volume2 size={17} />
                Speak again
              </button>
              <div className="emergency-langs" role="group" aria-label="Emergency language">
                {LOCAL_LANGS.map((code) => {
                  const language = LANGUAGES[code]
                  return (
                    <button
                      key={code}
                      type="button"
                      className={`emergency-lang-pill ${code === localLang ? 'is-active' : ''}`}
                      aria-pressed={code === localLang}
                      onClick={() => chooseLanguage(code)}
                    >
                      {language.native}
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="emergency-note">Show this screen to a supervisor, security guard, or anyone nearby.</p>
          </main>
        </m.div>
      )}
    </AnimatePresence>
  )
}
