import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { SPRING_GENTLE } from './MotionProvider'

export interface ToastData {
  id: number
  message: string
  tone: 'info' | 'success' | 'error' | 'warning'
  action?: {
    label: string
    onClick: () => void
  }
}

export function Toast({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) {
  const Icon =
    toast?.tone === 'success'
      ? CheckCircle2
      : toast?.tone === 'error' || toast?.tone === 'warning'
        ? TriangleAlert
        : Info

  return (
    <AnimatePresence>
      {toast && (
        <m.div
          key={toast.id}
          className={`toast toast-${toast.tone}`}
          role={toast.tone === 'error' ? 'alert' : 'status'}
          initial={{ opacity: 0, x: '-50%', y: -14, scale: 0.96 }}
          animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
          exit={{ opacity: 0, x: '-50%', y: -12, scale: 0.96 }}
          transition={SPRING_GENTLE}
        >
          <span className="toast-icon">
            <Icon size={17} />
          </span>
          <p>{toast.message}</p>
          {toast.action && (
            <button
              type="button"
              className="toast-action-btn"
              onClick={() => {
                toast.action?.onClick()
              }}
            >
              {toast.action.label}
            </button>
          )}
          <button type="button" className="toast-close" onClick={onClose} aria-label="Dismiss message">
            <X size={16} />
          </button>
        </m.div>
      )}
    </AnimatePresence>
  )
}
