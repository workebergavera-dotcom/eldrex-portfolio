'use client'

import { useMotionValue, useSpring, motion, AnimatePresence } from 'framer-motion'
import React, { useRef, useEffect } from 'react'

export type AvatarState = 'idle' | 'thinking' | 'talking'

interface AvatarProps {
  state: AvatarState
  size?: number
}

const TOTAL_FRAMES = 150

function frameSrc(n: number) {
  return `/avatar-frames/frame-${String(n).padStart(4, '0')}.webp`
}

// ── Thinking dots — isolated, no parent re-renders ───────────────────
const ThinkingDots = React.memo(function ThinkingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.85 }}
      transition={{ duration: 0.2 }}
      className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 items-center
                 bg-zinc-800/90 border border-zinc-700/70 rounded-full px-2.5 py-1.5
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
    >
      {[0, 0.18, 0.36].map((delay, i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-teal-400 block"
          animate={{ scale: [0.55, 1, 0.55], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.1, repeat: Infinity, delay, ease: 'easeInOut' }}
        />
      ))}
    </motion.div>
  )
})

// ── Talking waveform — isolated ──────────────────────────────────────
const TalkingWave = React.memo(function TalkingWave() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.2 }}
      className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5 items-center h-5
                 bg-zinc-800/90 border border-zinc-700/70 rounded-full px-3
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
    >
      {[0, 0.1, 0.2, 0.1, 0].map((delay, i) => (
        <motion.span
          key={i}
          className="w-0.5 rounded-full bg-teal-400 block origin-bottom"
          animate={{ scaleY: [0.35, 1, 0.35] }}
          transition={{ duration: 0.62, repeat: Infinity, delay, ease: 'easeInOut' }}
          style={{ height: '12px' }}
        />
      ))}
    </motion.div>
  )
})

// ── Mouse-tracking frame image — zero React re-renders on frame swap ──
const AvatarImage = React.memo(function AvatarImage({ size }: { size: number }) {
  const imgRef = useRef<HTMLImageElement>(null)

  // Normalized mouse X: 0 (left) → 1 (right), default center
  const mouseX = useMotionValue(0.5)

  // Spring smoothing for natural, weighted feel
  const springX = useSpring(mouseX, { stiffness: 55, damping: 18, mass: 0.8 })

  // Track mouse across entire window
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX])

  // Subscribe to spring — update <img src> directly, bypasses React render cycle
  useEffect(() => {
    return springX.on('change', (val) => {
      const frame = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(val * (TOTAL_FRAMES - 1)) + 1))
      if (imgRef.current) {
        imgRef.current.src = frameSrc(frame)
      }
    })
  }, [springX])

  // Progressively preload remaining frames during browser idle time
  useEffect(() => {
    let frameIdx = 2
    const preload = () => {
      if (frameIdx > TOTAL_FRAMES) return
      const img = new Image()
      img.src = frameSrc(frameIdx++)
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(preload)
      } else {
        setTimeout(preload, 20)
      }
    }
    // Start after a short delay so initial paint isn't blocked
    const id = setTimeout(preload, 600)
    return () => clearTimeout(id)
  }, [])

  return (
    <div
      style={{ width: size, height: size, flexShrink: 0 }}
      className="rounded-full overflow-hidden bg-white
                 shadow-[0_0_0_3px_rgba(9,9,11,1),0_0_0_5px_rgba(45,212,191,0.2)]"
    >
      <img
        ref={imgRef}
        src={frameSrc(1)}
        width={size}
        height={size}
        alt="Eldrex Bergavera"
        draggable={false}
        style={{ objectFit: 'cover', display: 'block', width: '100%', height: '100%' }}
      />
    </div>
  )
})

// ── Subtle breathing float — isolated perpetual motion ───────────────
const BreathingWrapper = React.memo(function BreathingWrapper({
  children,
  state,
}: {
  children: React.ReactNode
  state: AvatarState
}) {
  return (
    <motion.div
      animate={
        state === 'thinking'
          ? { y: [0, -8, 0], scale: [1, 1.018, 1] }
          : { y: [0, -5, 0], scale: [1, 1.01, 1] }
      }
      transition={{
        duration: state === 'thinking' ? 1.8 : 4.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
})

// ── Expanding pulse ring when thinking ───────────────────────────────
const PulseRing = React.memo(function PulseRing({
  active,
  size,
}: {
  active: boolean
  size: number
}) {
  if (!active) return null
  return (
    <motion.div
      className="absolute rounded-full border border-teal-400/30"
      style={{ width: size, height: size }}
      initial={{ scale: 1, opacity: 0.5 }}
      animate={{ scale: 1.55, opacity: 0 }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
    />
  )
})

// ── Public Avatar component ───────────────────────────────────────────
const Avatar = React.memo(function Avatar({ state, size = 156 }: AvatarProps) {
  return (
    <div className="relative" style={{ width: size, height: size + 24 }}>
      {/* Pulse ring sits behind avatar */}
      <div className="absolute inset-0 flex items-start justify-center">
        <PulseRing active={state === 'thinking'} size={size} />
      </div>

      {/* Breathing + frame image */}
      <BreathingWrapper state={state}>
        <AvatarImage size={size} />
      </BreathingWrapper>

      {/* State indicators */}
      <AnimatePresence mode="wait">
        {state === 'thinking' && <ThinkingDots key="thinking" />}
        {state === 'talking' && <TalkingWave key="talking" />}
      </AnimatePresence>
    </div>
  )
})

export default Avatar
