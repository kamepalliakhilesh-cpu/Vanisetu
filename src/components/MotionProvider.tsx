import type { ReactNode } from 'react'
import { LazyMotion, MotionConfig, domMax } from 'motion/react'

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 32,
  mass: 0.7,
}

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 30,
  mass: 0.85,
}

export const SPRING_SHEET = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 34,
  mass: 0.9,
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
