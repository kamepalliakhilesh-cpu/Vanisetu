import { useEffect, useRef } from 'react'
import * as m from 'motion/react-m'
import { AudioLines, HardHat, MicOff, Play, Sparkles, Stethoscope, Volume2, X } from 'lucide-react'
import { SAMPLE_CONVERSATIONS, WISPR_DEMO_BEAT, type SampleConversation } from '../data/samples'
import { BottomSheet } from './BottomSheet'
import { SPRING_TACTILE } from './MotionProvider'
import { hapticTap } from '../lib/haptics'
import { tts } from '../lib/tts'

interface SimulateModalProps {
  open: boolean
  onClose: () => void
  onRun: (sample: SampleConversation) => void
  onRunWisprBeat?: () => void
}

export function SimulateModal({ open, onClose, onRun, onRunWisprBeat }: SimulateModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => closeRef.current?.focus(), 120)
    return () => window.clearTimeout(timer)
  }, [open])

  return (
    <BottomSheet
      open={open}
      panelClassName="simulate-panel"
      ariaLabelledBy="simulate-title"
      onClose={onClose}
      header={
        <header className="sheet-head">
          <div className="sheet-title-wrap">
            <span className="sheet-title-icon simulate-icon">
              <AudioLines size={20} />
            </span>
            <div>
              <h2 id="simulate-title">Simulate sample conversation</h2>
              <p>No microphone needed. Turn sound on to watch the full two-way flow.</p>
            </div>
          </div>
          <button ref={closeRef} type="button" className="icon-btn close-btn" onClick={onClose} aria-label="Close samples">
            <X size={20} />
          </button>
        </header>
      }
    >
      <div className="simulate-scroll">
        <div className="simulate-note">
          <Volume2 size={17} />
          <p>
            Each turn animates the live voice wave, switches active speaker pills, renders a bilingual card, and speaks
            aloud.
          </p>
        </div>

        {!tts.isSupported() && (
          <div className="simulate-warning">
            <MicOff size={16} />
            This browser cannot speak aloud. Cards will still appear cleanly.
          </div>
        )}

        {onRunWisprBeat && (
          <m.button
            type="button"
            className="wispr-beat-card"
            onClick={() => {
              void hapticTap('medium')
              onRunWisprBeat()
            }}
            aria-label="Play scripted Wispr preview (not a live API call)"
            whileTap={{ scale: 0.985 }}
            transition={SPRING_TACTILE}
          >
            <span className="wispr-beat-badge">
              <Sparkles size={13} />
              Scripted Wispr preview
            </span>
            <strong>{WISPR_DEMO_BEAT.title}</strong>
            <span className="wispr-beat-preview">
              <del>“{WISPR_DEMO_BEAT.rawHeard.slice(0, 62)}…”</del> → “{WISPR_DEMO_BEAT.cleanedTranscript}”
            </span>
            <span className="wispr-beat-preview">Uses a written example. Hold the talk button for a live Wispr turn.</span>
          </m.button>
        )}

        <div className="sample-list">
          {SAMPLE_CONVERSATIONS.map((sample, index) => {
            const isWorker = sample.id === 'team-leader'
            const Icon = isWorker ? HardHat : Stethoscope
            return (
              <m.button
                key={sample.id}
                type="button"
                className={`sample-card sample-${sample.accent}`}
                onClick={() => {
                  void hapticTap('medium')
                  onRun(sample)
                }}
                aria-label={`Play sample conversation: ${sample.title}`}
                whileTap={{ scale: 0.985 }}
                transition={SPRING_TACTILE}
              >
                <span className="sample-icon">
                  <Icon size={24} />
                </span>
                <span className="sample-copy">
                  <span className="sample-topline">
                    <span className="sample-tag">Sample {index + 1}</span>
                    <span className="sample-turns">{sample.turns.length} turns · auto voice</span>
                  </span>
                  <strong>{sample.title}</strong>
                  <span className="sample-subtitle">{sample.subtitle}</span>
                  <span className="sample-description">{sample.description}</span>
                </span>
                <span className="sample-play">
                  <Play size={15} fill="currentColor" />
                  Play
                </span>
              </m.button>
            )
          })}
        </div>

        <p className="simulate-foot">
          Sample 1 demonstrates scaffold safety, daily wages, and overtime. Sample 2 walks through fever, nausea, and
          tablet dosage.
        </p>
      </div>
    </BottomSheet>
  )
}
