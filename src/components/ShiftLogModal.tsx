import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  IndianRupee,
  MessageCircle,
  ShieldAlert,
  Square,
  Volume2,
  X,
} from 'lucide-react'
import { LANGUAGES, type LangCode } from '../data/languages'
import { CATEGORY_META, type GuideCategory } from '../data/scenarioTypes'
import { UI_STRINGS } from '../data/uiStrings'
import type { ChatMessage } from '../lib/chat'
import { hapticTap } from '../lib/haptics'
import {
  buildNativeSpokenSummary,
  buildShiftReceiptText,
  buildWhatsAppShareUrl,
  summarizeShiftLedger,
} from '../lib/ledger'
import { tts } from '../lib/tts'
import { BottomSheet } from './BottomSheet'

interface ShiftLogModalProps {
  open: boolean
  messages: ChatMessage[]
  workerLang: LangCode
  uiLang: LangCode
  onClose: () => void
  onNotify: (message: string, tone: 'success' | 'info' | 'warning') => void
}

const GROUPS: GuideCategory[] = ['work', 'pay', 'health']

function formatClock(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function ShiftLogModal({ open, messages, workerLang, uiLang, onClose, onNotify }: ShiftLogModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const [speakingSummary, setSpeakingSummary] = useState(false)

  useEffect(() => {
    if (!open) {
      tts.stop()
      setSpeakingSummary(false)
      return
    }
    const timer = window.setTimeout(() => closeRef.current?.focus(), 120)
    return () => window.clearTimeout(timer)
  }, [open])

  const summary = summarizeShiftLedger(messages)
  const ui = UI_STRINGS[uiLang]
  const uncategorized = messages.filter((message) => !message.category)
  const displayAmount = summary.confirmedAmountInr || summary.latestPayInr

  const speakSummary = async () => {
    if (speakingSummary) {
      tts.stop()
      setSpeakingSummary(false)
      return
    }
    const spoken = buildNativeSpokenSummary(messages, workerLang)
    setSpeakingSummary(true)
    const ok = await tts.speak(spoken, workerLang, {
      onStart: () => setSpeakingSummary(true),
      onEnd: () => setSpeakingSummary(false),
    })
    if (!ok) {
      setSpeakingSummary(false)
      onNotify(spoken, 'info')
    }
  }

  const copySummary = async () => {
    const text = buildShiftReceiptText(messages)
    try {
      await navigator.clipboard.writeText(text)
      void hapticTap('light')
      onNotify('Shift log copied to clipboard.', 'success')
    } catch {
      onNotify('Could not access clipboard on this browser. Use Save receipt instead.', 'warning')
    }
  }

  const downloadReceipt = () => {
    const text = buildShiftReceiptText(messages)
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `vanisetu-shift-log-${new Date().toISOString().slice(0, 10)}.txt`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    void hapticTap('light')
    onNotify('Shift log saved.', 'success')
  }

  return (
    <BottomSheet
      open={open}
      panelClassName="shift-log-panel"
      ariaLabelledBy="shift-log-title"
      onClose={onClose}
      header={
        <header className="sheet-head">
          <div className="sheet-title-wrap">
            <span className="sheet-title-icon">
              <FileText size={20} />
            </span>
            <div>
              <h2 id="shift-log-title">Shift Safety &amp; Pay Log</h2>
              <p>
                {messages.length} {messages.length === 1 ? 'record' : 'records'} · {summary.confirmedCount} confirmed
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn close-btn"
            onClick={onClose}
            aria-label="Close shift log"
          >
            <X size={20} />
          </button>
        </header>
      }
    >
      <div className="shift-log-scroll">
        <div className="shift-log-stats">
          <div className="shift-stat-card">
            <ClipboardCheck size={16} />
            <div>
              <strong>{summary.totalTurns}</strong>
              <span>Translated turns</span>
            </div>
          </div>
          <div className="shift-stat-card is-agreed">
            <CheckCircle2 size={16} />
            <div>
              <strong>{summary.confirmedCount}</strong>
              <span>Marked understood</span>
            </div>
          </div>
          <div className="shift-stat-card is-money">
            <IndianRupee size={16} />
            <div>
              <strong>{displayAmount ? `₹${displayAmount}` : '—'}</strong>
              <span>
                {summary.confirmedAmountInr ? 'Pay agreed' : 'Pay noted'}
                {summary.overtimeHours ? ` · ${summary.overtimeHours}h OT` : ''}
              </span>
            </div>
          </div>
          <div className={`shift-stat-card ${summary.urgentCount ? 'is-urgent' : ''}`}>
            <ShieldAlert size={16} />
            <div>
              <strong>{summary.safetyCount}</strong>
              <span>
                Safety logs{summary.urgentCount ? ` · ${summary.urgentCount} urgent` : ''}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={`shift-speak-btn ${speakingSummary ? 'is-speaking' : ''}`}
          onClick={() => void speakSummary()}
          aria-label="Hear shift summary aloud"
        >
          {speakingSummary ? <Square size={15} fill="currentColor" /> : <Volume2 size={16} />}
          <span>{speakingSummary ? 'Stop summary' : `${ui.hearShiftSummary} · Hear summary (${LANGUAGES[workerLang].native})`}</span>
        </button>

        {GROUPS.map((category) => {
          const items = messages.filter((message) => message.category === category)
          if (!items.length) return null
          const meta = CATEGORY_META[category]
          return (
            <section className="shift-log-group" key={category}>
              <h3 className="shift-group-head" style={{ color: meta.color }}>
                <span className="shift-group-dot" style={{ background: meta.color }} />
                {meta.label} ({items.length})
              </h3>
              <ul className="shift-log-list">
                {items.map((item) => {
                  const src = LANGUAGES[item.sourceLang]
                  const dst = LANGUAGES[item.targetLang]
                  return (
                    <li key={item.id} className="shift-log-item">
                      <div className="shift-item-meta">
                        <span>
                          {src.tag} → {dst.tag} · {formatClock(item.createdAt)}
                        </span>
                        {item.feedback === 'up' && <span className="shift-agreed-pill">Agreed</span>}
                      </div>
                      <p className="shift-item-title">{item.title ?? item.sourceText}</p>
                      <p className="shift-item-translated">{item.translatedText}</p>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}

        {uncategorized.length > 0 && (
          <section className="shift-log-group">
            <h3 className="shift-group-head">
              <span className="shift-group-dot" />
              Conversation ({uncategorized.length})
            </h3>
            <ul className="shift-log-list">
              {uncategorized.map((item) => {
                const src = LANGUAGES[item.sourceLang]
                const dst = LANGUAGES[item.targetLang]
                return (
                  <li key={item.id} className="shift-log-item">
                    <div className="shift-item-meta">
                      <span>
                        {src.tag} → {dst.tag} · {formatClock(item.createdAt)}
                      </span>
                      {item.feedback === 'up' && <span className="shift-agreed-pill">Agreed</span>}
                    </div>
                    <p className="shift-item-title">{item.sourceText}</p>
                    <p className="shift-item-translated">{item.translatedText}</p>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <div className="shift-log-actions">
          <a
            className="save-btn shift-whatsapp-link"
            href={buildWhatsAppShareUrl(messages)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> {ui.whatsappShare}
          </a>
          <button type="button" className="ghost-btn" onClick={() => void copySummary()}>
            <Copy size={16} /> Copy
          </button>
          <button type="button" className="ghost-btn" onClick={downloadReceipt}>
            <Download size={16} /> .txt
          </button>
        </div>
      </div>
    </BottomSheet>
  )
}
