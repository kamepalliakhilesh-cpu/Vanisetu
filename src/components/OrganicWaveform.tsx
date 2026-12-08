import { useEffect, useRef } from 'react'
import { getAnalyser, readEnergy } from '../lib/audio'

interface OrganicWaveformProps {
  active: boolean
  demo?: boolean
  color: string
  secondaryColor?: string
}

/**
 * 60fps multi-harmonic Bezier voice ribbon driven by real microphone energy
 * when recording, natural speech cadence during demo playback, and a visible,
 * living baseline tide when idle.
 */
export function OrganicWaveform({
  active,
  demo = false,
  color,
  secondaryColor,
}: OrganicWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const frameRef = useRef<number>(0)
  const sizeRef = useRef({ width: 0, height: 0 })
  const smoothedAmpRef = useRef(0.24)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    const resize = () => {
      const target = canvas.parentElement ?? canvas
      const rect = target.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const pixelW = Math.min(2048, Math.max(1, Math.floor(rect.width * dpr)))
      const pixelH = Math.min(1024, Math.max(1, Math.floor(rect.height * dpr)))
      sizeRef.current = { width: rect.width, height: rect.height }
      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW
        canvas.height = pixelH
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas.parentElement ?? canvas)

    let phase = 0

    const drawRibbon = (
      width: number,
      height: number,
      amplitude: number,
      freq: number,
      speed: number,
      alpha: number,
      strokeColor: string,
      lineWidth: number,
    ) => {
      const midY = height / 2
      const segments = 32
      context.beginPath()
      for (let step = 0; step <= segments; step += 1) {
        const progress = step / segments
        const x = progress * width
        const envelope = Math.sin(Math.PI * progress)
        const waveA = Math.sin(progress * Math.PI * freq + phase * speed)
        const waveB = Math.cos(progress * Math.PI * (freq * 0.6) - phase * (speed * 0.72))
        const y = midY + (waveA * 0.65 + waveB * 0.35) * amplitude * envelope * (height * 0.44)
        if (step === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
      context.strokeStyle = strokeColor
      context.globalAlpha = alpha
      context.lineWidth = lineWidth
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.stroke()
    }

    const renderFrame = () => {
      if (!reducedMotion) {
        frameRef.current = requestAnimationFrame(renderFrame)
      }
      const { width, height } = sizeRef.current
      if (!width || !height) return

      context.clearRect(0, 0, width, height)

      let targetAmp = 0.25 + 0.08 * Math.sin(phase * 0.7)
      if (active && demo) {
        const cadence = 0.56 + 0.32 * Math.sin(phase * 2.2) + 0.12 * Math.cos(phase * 4.5)
        targetAmp = Math.max(0.32, Math.min(0.98, cadence))
      } else if (active) {
        const micEnergy = readEnergy(getAnalyser())
        if (micEnergy > 0.02) {
          targetAmp = Math.max(0.28, Math.min(1, micEnergy * 1.5))
        } else {
          targetAmp = 0.44 + 0.28 * (Math.sin(phase * 1.9) * 0.5 + 0.5)
        }
      }

      smoothedAmpRef.current += (targetAmp - smoothedAmpRef.current) * 0.22
      const amp = reducedMotion ? (active ? 0.5 : 0.2) : smoothedAmpRef.current
      phase += active ? 0.1 : 0.035

      const accent2 = secondaryColor ?? color
      drawRibbon(width, height, amp * 0.65, 3.2, 1.3, active ? 0.35 : 0.32, accent2, 2)
      drawRibbon(width, height, amp * 0.88, 4.3, -0.95, active ? 0.58 : 0.45, color, 2.25)
      drawRibbon(width, height, amp, 2.4, 1.0, active ? 0.98 : 0.78, color, 2.75)
      context.globalAlpha = 1
    }

    renderFrame()

    return () => {
      cancelAnimationFrame(frameRef.current)
      observer.disconnect()
    }
  }, [active, demo, color, secondaryColor])

  return (
    <div className="waveform-box" aria-hidden="true">
      <canvas ref={canvasRef} className="waveform-canvas" />
    </div>
  )
}
