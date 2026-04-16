'use client'

import { useMotionValue, useSpring, motion, animate, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'

// ── Rainbow halo that follows the cursor ─────────────────────────────
const RainbowHalo = function RainbowHalo() {
  const mouseX = useMotionValue(-600)
  const mouseY = useMotionValue(-600)
  const opacity = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 52, damping: 22, mass: 0.9 })
  const springY = useSpring(mouseY, { stiffness: 52, damping: 22, mass: 0.9 })

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      animate(opacity, 1, { duration: 0.35, ease: 'easeOut' })

      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        animate(opacity, 0, { duration: 1.4, ease: 'easeInOut' })
      }, 2500)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [mouseX, mouseY, opacity])

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
      style={{ opacity }}
    >
      <motion.div
        style={{
          position: 'absolute',
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          width: 520,
          height: 520,
          borderRadius: '50%',
          background:
            'conic-gradient(from 0deg, rgba(255,80,120,0.9), rgba(255,160,0,0.9), rgba(250,220,0,0.9), rgba(60,230,130,0.9), rgba(0,200,255,0.9), rgba(130,90,255,0.9), rgba(255,80,120,0.9))',
          filter: 'blur(72px)',
          opacity: 0.07,
          mixBlendMode: 'normal' as const,
        }}
      />
    </motion.div>
  )
}

// ── Liquid splash rings on click ─────────────────────────────────────
interface Splash {
  id: number
  x: number
  y: number
}

const RING_CONFIGS = [
  { delay: 0, maxSize: 120, duration: 0.55 },
  { delay: 0.06, maxSize: 80, duration: 0.45 },
]

const SplashContainer = function SplashContainer() {
  const [splashes, setSplashes] = useState<Splash[]>([])
  const counterRef = useRef(0)

  const addSplash = useCallback((e: MouseEvent) => {
    const id = counterRef.current++
    setSplashes(prev => [...prev, { id, x: e.clientX, y: e.clientY }])
    setTimeout(() => {
      setSplashes(prev => prev.filter(s => s.id !== id))
    }, 800)
  }, [])

  useEffect(() => {
    window.addEventListener('click', addSplash)
    return () => window.removeEventListener('click', addSplash)
  }, [addSplash])

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      <AnimatePresence>
        {splashes.map(({ id, x, y }) => (
          <div key={id}>
            {RING_CONFIGS.map((ring, i) => (
              <motion.div
                key={i}
                style={{
                  position: 'fixed',
                  left: x,
                  top: y,
                  translateX: '-50%',
                  translateY: '-50%',
                  borderRadius: '50%',
                  border: '1.5px solid transparent',
                  background:
                    'conic-gradient(from 0deg, #ff5080, #ffa000, #fadc00, #3ce682, #00c8ff, #8260ff, #ff5080) border-box',
                  WebkitMask:
                    'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'destination-out',
                  maskComposite: 'exclude',
                }}
                initial={{ width: 0, height: 0, opacity: 0.85 }}
                animate={{
                  width: ring.maxSize,
                  height: ring.maxSize,
                  opacity: 0,
                }}
                transition={{
                  duration: ring.duration,
                  delay: ring.delay,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default function MouseEffects() {
  return (
    <>
      <RainbowHalo />
      <SplashContainer />
    </>
  )
}
